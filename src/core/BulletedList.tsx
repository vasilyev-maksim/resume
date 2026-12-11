import * as React from "react"
import { Link, ILink, isLink } from "./Link"

export type IBullet = React.ReactNode | ILink | IBullet[]
export const BulletedList: React.FC<{
  bullets: IBullet[]
  hideBullets?: boolean
}> = ({ bullets, hideBullets }) => {
  return (
    <ul className={hideBullets ? "no-bullets" : undefined}>
      {bullets.map((x, i) =>
        Array.isArray(x) ? (
          <BulletedList key={i} bullets={x} />
        ) : (
          <li key={i}>{isLink(x) ? <Link {...x} /> : x}</li>
        ),
      )}
    </ul>
  )
}
