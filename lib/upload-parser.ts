import * as XLSX from 'xlsx'
import { z } from 'zod'

// Validation schema
const LetterRowSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required'),
  message: z.string().min(1, 'Message is required'),
})

export type LetterRow = z.infer<typeof LetterRowSchema>

export interface ParseResult {
  success: boolean
  data?: LetterRow[]
  errors?: Array<{ row: number; field: string; message: string }>
}

export async function parseExcelFile(file: File): Promise<ParseResult> {
  try {
    // Read file
    const arrayBuffer = await file.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })

    // Get first sheet
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]

    // Convert to JSON
    const rawData = XLSX.utils.sheet_to_json(worksheet, {
      header: ['email', 'name', 'message'],
      range: 1 // Skip header row
    })

    // Validate and parse
    const errors: Array<{ row: number; field: string; message: string }> = []
    const validatedData: LetterRow[] = []

    rawData.forEach((row: any, index: number) => {
      // Skip empty rows
      if (!row.email && !row.name && !row.message) {
        return
      }

      try {
        const validated = LetterRowSchema.parse(row)
        validatedData.push(validated)
      } catch (error) {
        if (error instanceof z.ZodError) {
          error.errors.forEach(err => {
            errors.push({
              row: index + 2, // +2 because: +1 for 0-index, +1 for header
              field: err.path[0] as string,
              message: err.message
            })
          })
        }
      }
    })

    if (errors.length > 0) {
      return { success: false, errors }
    }

    if (validatedData.length === 0) {
      return {
        success: false,
        errors: [{ row: 0, field: 'file', message: 'No valid data found in file' }]
      }
    }

    return { success: true, data: validatedData }

  } catch (error) {
    return {
      success: false,
      errors: [{ row: 0, field: 'file', message: 'Failed to parse file. Please ensure it is a valid Excel file.' }]
    }
  }
}

export function downloadTemplate() {
  const template = [
    ['Email', 'Name', 'Message'],
    ['john@example.com', 'John Doe', 'Thank you for everything. It has been a pleasure working with you.'],
    ['jane@example.com', 'Jane Smith', 'I will miss our collaboration. Wishing you all the best in your future endeavors.'],
  ]

  const ws = XLSX.utils.aoa_to_sheet(template)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Letters')

  XLSX.writeFile(wb, 'farewell-letters-template.xlsx')
}
