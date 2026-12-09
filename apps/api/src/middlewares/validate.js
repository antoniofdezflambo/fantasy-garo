const PARTS = ['body', 'query', 'params']

export const validate = (schema) => (req, res, next) => {
  try {
    const validated = {}
    const details = []

    for (const part of PARTS) {
      if (!schema[part]) continue

      const result = schema[part].safeParse(req[part])

      if (result.success) {
        validated[part] = result.data
      } else {
        for (const issue of result.error.issues) {
          details.push({
            in: part,
            field: issue.path.join('.'),
            message: issue.message,
          })
        }
      }
    }

    if (details.length > 0) {
      return res.status(400).json({ error: 'Validation errors', details })
    }

    req.validated = validated
    next()
  } catch (err) {
    res.status(400).json({ error: err.errors })
  }
}
