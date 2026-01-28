import { useParams } from "react-router-dom";

export default function MoreAboutQuiz() {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <h1>about {id}</h1>
    </div>
  )
}
