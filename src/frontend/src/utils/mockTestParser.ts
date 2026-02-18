import { MockTest, Question } from '../types/mockTest';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ParseResult {
  success: boolean;
  data?: MockTest;
  errors?: ValidationError[];
}

export function parseMockTestJSON(jsonContent: string): ParseResult {
  const errors: ValidationError[] = [];

  try {
    const parsed = JSON.parse(jsonContent);

    // Validate title
    if (!parsed.title || typeof parsed.title !== 'string') {
      errors.push({
        field: 'title',
        message: 'Test title is required and must be a string',
      });
    }

    // Validate timeLimit
    if (typeof parsed.timeLimit !== 'number' || parsed.timeLimit <= 0) {
      errors.push({
        field: 'timeLimit',
        message: 'Time limit is required and must be a positive number (in seconds)',
      });
    }

    // Validate questions array
    if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      errors.push({
        field: 'questions',
        message: 'Questions array is required and must contain at least one question',
      });
    } else {
      // Validate each question
      parsed.questions.forEach((q: any, index: number) => {
        const qPrefix = `questions[${index}]`;

        if (!q.id || typeof q.id !== 'string') {
          errors.push({
            field: `${qPrefix}.id`,
            message: `Question ${index + 1}: ID is required and must be a string`,
          });
        }

        if (!q.text || typeof q.text !== 'string') {
          errors.push({
            field: `${qPrefix}.text`,
            message: `Question ${index + 1}: Text is required and must be a string`,
          });
        }

        if (!Array.isArray(q.options) || q.options.length < 2) {
          errors.push({
            field: `${qPrefix}.options`,
            message: `Question ${index + 1}: Options must be an array with at least 2 items`,
          });
        }

        if (
          typeof q.correctOption !== 'number' ||
          q.correctOption < 0 ||
          (Array.isArray(q.options) && q.correctOption >= q.options.length)
        ) {
          errors.push({
            field: `${qPrefix}.correctOption`,
            message: `Question ${index + 1}: Correct option must be a valid index (0-${q.options?.length - 1 || 0})`,
          });
        }

        // Validate optional supplement
        if (q.supplement) {
          if (!['code', 'output', 'logic'].includes(q.supplement.type)) {
            errors.push({
              field: `${qPrefix}.supplement.type`,
              message: `Question ${index + 1}: Supplement type must be 'code', 'output', or 'logic'`,
            });
          }
          if (typeof q.supplement.content !== 'string') {
            errors.push({
              field: `${qPrefix}.supplement.content`,
              message: `Question ${index + 1}: Supplement content must be a string`,
            });
          }
        }
      });
    }

    if (errors.length > 0) {
      return { success: false, errors };
    }

    return {
      success: true,
      data: parsed as MockTest,
    };
  } catch (error) {
    return {
      success: false,
      errors: [
        {
          field: 'json',
          message: `Invalid JSON format: ${error instanceof Error ? error.message : 'Unknown error'}`,
        },
      ],
    };
  }
}
