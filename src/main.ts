import { Editor } from './core/editor'
import { Toolbar } from './ui/toolbar'

const editor = new Editor('#editor')
new Toolbar('#toolbar', editor)

setInterval(() => {
  console.log('Editor content:', editor.getContent())
}, 5000)
