import * as React from "react"
import { JobItem } from "../core/JobItem"

export const Xsolla: React.FC = () => {
  return (
    <JobItem
      company={{
        name: "Xsolla",
        link: "https://xsolla.com/",
      }}
      location="Azerbaijan"
      position="Senior Fullstack Engineer"
      dates={{
        from: "May 2026",
        to: "present",
      }}
      techStack={[
        "HTML5 & CSS3",
        "CSS modules",
        "TypeScript",
        "react",
        "payload-cms",
        "mongodb",
      ]}
    />
  )
}
