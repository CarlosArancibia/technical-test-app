export const login = async (credentials) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),

      // forzar el error
      // body: JSON.stringify({ ...credentials, forceError: true }),
    })

    const data = await response.json()

    if (response.ok && data.success) {
      return { success: true, data }
    } else {
      return { success: false, message: data.message || 'Error al iniciar sesión' }
    }
  } catch (error) {
    return { success: false, message: 'Ocurrió un error inesperado' }
  }
}
