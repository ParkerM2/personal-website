import { queryOptions } from "@tanstack/react-query"

import syrniaClientData from "@/shared/data/syrnia-client.json"

import type { SyrniaClientInfo } from "../model/types"

const syrniaClient = syrniaClientData as SyrniaClientInfo

export const syrniaClientQueryOptions = {
  info: () =>
    queryOptions({
      queryKey: ["syrnia-client"],
      queryFn: () => syrniaClient,
      staleTime: Infinity,
    }),
}
