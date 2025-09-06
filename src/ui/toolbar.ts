import { Editor } from '../core/editor'

export class Toolbar {
  private container: HTMLElement
  private editor: Editor

  constructor(selector: string, editor: Editor) {
    const el = document.querySelector<HTMLElement>(selector)
    if (!el) throw new Error(`Toolbar element ${selector} not found`)
    this.container = el
    this.editor = editor
    this.render()
  }

  private createButton(label: string, action: () => void): HTMLButtonElement {
    const button = document.createElement('button')
    button.textContent = label
    button.className = 'toolbar-button'
    button.addEventListener('click', action)
    return button
  }

  private render() {
    this.container.appendChild(this.createButton('B', () => this.editor.bold()))
    this.container.appendChild(
      this.createButton('I', () => this.editor.italic()),
    )
    this.container.appendChild(
      this.createButton('U', () => this.editor.underline()),
    )
  }
}
