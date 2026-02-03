'use client'

export const LoginForm = () => {
  const handleSubmit = async (e) => {
    e.preventDefault()

    console.log('form sent')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='p-4 border rounded shadow-sm bg-white d-flex flex-column gap-3'
      style={{ maxWidth: '400px', width: '100%' }}
    >
      <h2 className='mb-4 text-center'>Iniciar Sesión</h2>

      <div>
        <label htmlFor='ci' className='form-label'>
          Cédula de Identidad
        </label>
        <input type='text' className='form-control' id='ci' name='ci' placeholder='Ej: 2546505' />
      </div>

      <div>
        <label htmlFor='email' className='form-label'>
          Correo
        </label>
        <input
          type='email'
          className='form-control'
          id='email'
          name='email'
          placeholder='nombre@gmail.com'
        />
      </div>

      <div>
        <label htmlFor='password' className='form-label'>
          Contraseña
        </label>
        <input
          type='password'
          className='form-control'
          id='password'
          name='password'
          placeholder='••••••••'
        />
      </div>

      <button type='submit' className='btn btn-primary w-100'>
        Ingresar
      </button>
    </form>
  )
}
