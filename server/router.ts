import increment from './procedures/counter/increment'
import read from './procedures/counter/read'

const router = {
  counter: { read, increment }
}

export default router
