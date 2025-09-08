import { App, root } from 'webframework'
import './style.css'
import AppRoot from './roots/AppRoot.jsx'

new App(
  root(AppRoot, "#app")
).render()
