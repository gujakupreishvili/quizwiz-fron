import type { ErrorMessageType } from "./types";
export default function Error({message}: ErrorMessageType) {
  return (
    <p className="text-red500 text-xs mt-1">{message}</p>
  )
}
