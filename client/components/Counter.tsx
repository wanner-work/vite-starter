import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import ChildComponent from '@/components/ChildComponent'

export default function Counter() {
  const queryClient = useQueryClient()
  const counterOptions = orpc.counter.read.queryOptions()
  const counter = useQuery(counterOptions)
  const increment = useMutation(
    orpc.counter.increment.mutationOptions({
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: counterOptions.queryKey })
    })
  )

  return (
    <div>
      {counter.isPending && <p role="status">Loading counter…</p>}
      {counter.isError && <p role="alert">Could not load the counter.</p>}
      {increment.isError && <p role="alert">Could not increase the counter.</p>}
      <button
        className="bg-primary text-primary-foreground px-2 py-1"
        disabled={!counter.isSuccess || increment.isPending}
        onClick={() => increment.mutate({ by: 1 })}
      >
        Increase
      </button>
      {counter.data !== undefined && <ChildComponent count={counter.data} />}
    </div>
  )
}
