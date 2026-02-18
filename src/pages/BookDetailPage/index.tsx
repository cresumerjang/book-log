import { useParams } from 'react-router-dom'

function BookDetailPage() {
  const { id } = useParams()

  return (
    <div>
      <h1>독서 상세</h1>
      <p>ID: {id}</p>
    </div>
  )
}

export default BookDetailPage
