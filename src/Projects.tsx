import * as React from "react"
import { BulletedList } from "./core/BulletedList"
import { Section } from "./core/Section"

export const Projects: React.FC = () => {
  return (
    <Section title="Personal projects">
      <BulletedList
        bullets={[
          {
            label: "Generative art gallery (p5.js + react)",
            href: "https://vasilyev-maksim.github.io/p5-experiments/",
          },
        ]}
      />
    </Section>
  )
}
