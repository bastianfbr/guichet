// The data contract shared by every layer.

export type BoxOfficeFr =
  | {
      status: 'ok'
      firstWeek: number
      cumul: number
      allocineId: number
      allocineUrl: string
      fetchedAt: number
    }
  | { status: 'not-found' } // no mapping, or no France table
  | { status: 'error'; retryable: boolean } // network, parsing, timeout
