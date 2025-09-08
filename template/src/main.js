import { App, root } from 'webframework'
import './style.css'
import AppRoot from './roots/AppRoot.js'

new App(
  root(AppRoot, "#app")
).render()
