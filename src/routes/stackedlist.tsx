import StackedList from '#/components/StackedList'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/stackedlist')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <StackedList/>
  )
}
