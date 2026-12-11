import * as React from "react"
import { Section } from "../core/Section"
import { Ibit } from "./Ibit"
import { PashaBank } from "./PashaBank"
import { Profit } from "./Profit"
import { Risk } from "./Risk"
import { SmartSolutions } from "./SmartSolutions"
import { Reddit } from "./Reddit"
import { Freelance } from "./Freelance"
import { Xsolla } from "./Xsolla"

export const Experience: React.FC = () => {
  return (
    <Section title="Experience">
      <Xsolla />
      <Freelance />
      <Reddit />
      <Ibit />
      <PashaBank />
      <Risk />
      <SmartSolutions />
      <Profit />
    </Section>
  )
}
