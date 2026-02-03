'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { login } from '@/services/auth'

export const LoginForm = () => {
  const router = useRouter()
  const [formData, setFormData] = useState({
    ci: '',
    email: '',
    password: '',
  })
  const [validationErrors, setValidationErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [globalError, setGlobalError] = useState('')

  // para esta pruebo hago una validación de este estilo, en una app real utilizaría algo como zod o yup
  const validate = () => {
    const errors = {}

    if (!formData.ci.trim()) {
      errors.ci = 'El CI es requerido'
    } else if (!/[0-9]/.test(formData.ci)) {
      errors.ci = 'El CI no es válido'
    }

    if (!formData.email.trim()) {
      errors.email = 'El correo es requerido'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'El correo no es válido'
    }
    if (!formData.password) errors.password = 'La contraseña es requerida'

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)

    const result = await login(formData)

    if (result.success) {
      router.push('/menu')
    } else {
      setGlobalError(result.message)
    }

    setLoading(false)
  }

  const handleChange = (e) => {
    const { value, name } = e.target

    setFormData((prev) => ({ ...prev, [name]: value }))

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='p-4 border rounded shadow-sm bg-white d-flex flex-column gap-3 m-3'
      style={{ maxWidth: '400px', width: '100%' }}
    >
      <h2 className='mb-4 text-center'>Iniciar Sesión</h2>

      {globalError && <div className='alert alert-danger'>{globalError}</div>}

      <div>
        <label htmlFor='ci' className='form-label'>
          Cédula de Identidad
        </label>
        <input
          type='text'
          className={`form-control ${validationErrors.ci ? 'is-invalid' : ''}`}
          id='ci'
          name='ci'
          placeholder='Ej: 2546505'
          value={formData.ci}
          onChange={handleChange}
        />
        {validationErrors.ci && <div className='invalid-feedback'>{validationErrors.ci}</div>}
      </div>

      <div>
        <label htmlFor='email' className='form-label'>
          Correo
        </label>
        <input
          type='email'
          className={`form-control ${validationErrors.email ? 'is-invalid' : ''}`}
          id='email'
          name='email'
          placeholder='nombre@gmail.com'
          value={formData.email}
          onChange={handleChange}
        />
        {validationErrors.email && <div className='invalid-feedback'>{validationErrors.email}</div>}
      </div>

      <div>
        <label htmlFor='password' className='form-label'>
          Contraseña
        </label>
        <input
          type='password'
          className={`form-control ${validationErrors.password ? 'is-invalid' : ''}`}
          id='password'
          name='password'
          placeholder='••••••••'
          value={formData.password}
          onChange={handleChange}
        />
        {validationErrors.password && <div className='invalid-feedback'>{validationErrors.password}</div>}
      </div>

      <button type='submit' className='btn btn-primary w-100' disabled={loading}>
        {loading ? 'Cargando...' : 'Ingresar'}
      </button>
    </form>
  )
}
