export const Commands = {
  bold: () => document.execCommand('bold'),
  italic: () => document.execCommand('italic'),
  underline: () => document.execCommand('underline'),
}

export function toggleBold() {
  const selection = window.getSelection()
  if (!selection || selection.rangeCount === 0) return
  const range = selection.getRangeAt(0)

  const parent = selection.anchorNode?.parentElement
  if (parent && parent.tagName === 'STRONG') {
    const textNode = document.createTextNode(parent.textContent || '')
    parent.replaceWith(textNode)
    return
  }

  const strong = document.createElement('strong')
  try {
    range.surroundContents(strong)
  } catch {
    const fragment = range.extractContents()
    strong.appendChild(fragment)
    range.insertNode(strong)
  }
}

export function toggleItalic() {
  const selection = window.getSelection()
  if (!selection || selection.rangeCount === 0) return
  const range = selection.getRangeAt(0)
  const parent = selection.anchorNode?.parentElement
  if (parent && parent.tagName === 'EM') {
    const textNode = document.createTextNode(parent.textContent || '')
    parent.replaceWith(textNode)
    return
  }
  const em = document.createElement('em')
  try {
    range.surroundContents(em)
  } catch {
    const fragment = range.extractContents()
    em.appendChild(fragment)
    range.insertNode(em)
  }
}
