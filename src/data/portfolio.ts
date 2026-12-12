import content from './portfolio.json'

export const { person, navigation, groups, skills, projects, learning, timeline, milestones } = content
export type Group = string
export type Skill = (typeof skills)[number]
export type Project = (typeof projects)[number]
