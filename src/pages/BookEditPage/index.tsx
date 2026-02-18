import { useParams } from 'react-router-dom'

function BookEditPage() {
  const { id } = useParams()

  return (
    <div>
      <h1>독서 수정</h1>
      <p>ID: {id}</p>
    </div>
  )
}

export default BookEditPage
