import type { FetchOptions } from "./types";

export async function fetchData({url, method}: FetchOptions) {
  const response = await fetch(`/api/${url}`, {method})
  if (response.ok) {
    if (response.status !== 204) {
      return await response.json()
    } else {
      return 'no content'
    }
  } else {
    const errorMessage = await response.json()
    throw {
      statusCode: response.status,
      message: errorMessage
    }
  }
}