import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import ProfileForm from './ProfileForm'
import SkillsForm from './SkillsForm'
import JobForm from './JobapplicationForm'
import JobTypeForm from './Conditionalvalidation'
import DateRangeForm from './DaterangeForm'
import SkillsCheckboxForm from './SkillscheckboxForm'
import NestedForm from './NestedForm'
import UsernameForm from './UserForm'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoginForm/>
    <RegisterForm/>
    <ProfileForm/>
    <SkillsForm/>
    <JobForm/>
    <JobTypeForm/>
    <DateRangeForm/>
    <SkillsCheckboxForm/>
    <NestedForm/>
    <UsernameForm/>
  </StrictMode>,
)
