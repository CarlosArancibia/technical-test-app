import { use } from 'react'

export default function ProcessCodePage({ params }) {
  const { 'process-code': processCode } = use(params)

  return (
    <div className='container mt-5'>
      <h1>Process code: {processCode}</h1>
    </div>
  )
}
