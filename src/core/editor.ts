import { Commands, toggleBold, toggleItalic } from './commands'

export class Editor {
  private element: HTMLElement

  constructor(selector: string) {
    const el = document.querySelector<HTMLElement>(selector)
    if (!el) throw new Error(`Editor element ${selector} not found`)
    this.element = el
  }

  bold() {
    toggleBold()
  }

  italic() {
    toggleItalic()
  }

  underline() {
    Commands.underline()
  }

  getContent(): string {
    return this.element.innerHTML
  }

  setContent(html: string) {
    this.element.innerHTML = html
  }
}
