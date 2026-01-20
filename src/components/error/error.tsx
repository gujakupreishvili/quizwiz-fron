export default function Error({message}: {message: string | undefined}) {
  return (
    <p className="text-red500 text-xs mt-1">{message}</p>
  )
}
