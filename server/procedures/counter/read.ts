import { z } from 'zod'
import database from '../../database/database'
import counter from '../../database/schema/counter'
import authenticated from '../authenticated'

const read = authenticated
  .input(z.undefined())
  .output(z.int().nonnegative())
  .handler(async () => {
    const [row] = await database.select({ value: counter.value }).from(counter)
    return row?.value ?? 0
  })

export default read
