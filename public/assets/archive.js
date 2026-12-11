(() => {
  'use strict'

  const titleOnFocus = document.title
  window.addEventListener('blur', () => {
    document.title = 'Still here.'
  })
  window.addEventListener('focus', () => {
    document.title = titleOnFocus
  })

  const progressKey = 'archive-found-v1'
  const hiddenKey = 'archive-unlisted-v1'
  const requiredIds = ['000', '001', '002', '003', '004', '005', '006', '007', '008']
  const knownIds = new Set([...requiredIds, '009'])
  const found = new Set(
    (localStorage.getItem(progressKey) || '')
      .split(',')
      .filter((id) => knownIds.has(id))
  )
  let hiddenUnlocked = localStorage.getItem(hiddenKey) === 'yes'

  const records = [
    {
      id: '000',
      title: 'The blank label',
      date: '2008-03-14',
      hash: '8a14d0c3f712',
      status: 'VERIFIED',
      kind: 'open',
      blocks: [
        {
          parts: [
            'The first question was not what the box held. It was why someone had written nothing on its label. I wanted to know who had left the blank line. ',
            { redacted: 'I kept the label.' },
            ' The paper was new; the box was not.'
          ]
        },
        'I mistook a record of absence for an invitation.'
      ]
    },
    {
      id: '001',
      title: 'The first break',
      date: '2008-03-16',
      hash: '1c6e4b0d93af',
      status: 'UNVERIFIED',
      kind: 'open',
      blocks: [
        'The first thing I broke was a line in a catalog, not a door. I changed one character in an index I did not own, and an ordinary entry slipped out of view. It returned the next morning. I called that harmless because it came back.',
        {
          puzzle: 'A line was moved three places forward. Move it back: ',
          code: 'WKH NHB LV WDWWHU'
        }
      ]
    },
    {
      id: '002',
      title: 'The person at the desk',
      date: '2008-04-02',
      hash: 'b98d20f43a6c',
      status: 'UNVERIFIED',
      kind: 'key',
      key: 'tatter',
      payload: 'U29tZW9uZSBjb3JyZWN0ZWQgdGhlIGVudHJ5IHdpdGhvdXQgYXNraW5nIHdobyBjaGFuZ2VkIGl0LiBUaGV5IGxlZnQgYSBwZW5jaWwgYmVzaWRlIHRoZSBrZXlib2FyZCBhbmQgYSBub3RlIGluIHRoZSBtYXJnaW46IGxlYXZlIHJvb20gZm9yIHRoZSBuZXh0IHBlcnNvbi4gSSBsZWFybmVkIHRoZWlyIGhhbmR3cml0aW5nIGJlZm9yZSBJIGxlYXJuZWQgdGhlaXIgdm9pY2UuIFRoZW4gdGhlIG5vdGVzIHN0b3BwZWQuIFRoZSBjaGFpciB3YXMgZW1wdHk7IG5vIG9uZSBhZ3JlZWQgdGhhdCBpdCBoYWQgYmVsb25nZWQgdG8gYW55b25lLg=='
    },
    {
      id: '003',
      title: 'The empty desk',
      date: '2009-02-11',
      hash: 'f04c91a62e7b',
      status: 'VERIFIED',
      kind: 'open',
      blocks: [
        {
          parts: [
            'I returned to the empty desk for months. A final line was left in its margin: ',
            { redacted: 'it was not a goodbye.' },
            ' The handwriting stopped, but the chair stayed.'
          ]
        },
        {
          puzzle: 'The last margin is Base64. The pause belongs between the words: ',
          code: 'U1RJTExIRVJF'
        }
      ]
    },
    {
      id: '004',
      title: 'The cost of correction',
      date: '2009-05-04',
      hash: '5d7a11c8e230',
      status: 'PURGED',
      kind: 'key',
      key: 'stillhere',
      payload: 'SSBtYWRlIG9uZSBtb3JlIGNvcnJlY3Rpb24gd2l0aG91dCBjaGVja2luZy4gQSBsZXR0ZXIgd2FzIHJvdXRlZCBpbnRvIHRoZSBibGFuayBJIGhhZCBtYWRlOyBieSB0aGUgdGltZSBJIG5vdGljZWQsIGl0cyByZXR1cm4gcGF0aCBoYWQgZmFkZWQuIEkgbG9zdCB0aGUgb25seSBjaGFuY2UgSSBoYWQgdG8gYW5zd2VyIHRoZSBwZXJzb24gd2hvIHRhdWdodCBtZSB0byBsZWF2ZSByb29tLiBObyBvbmUgcHVuaXNoZWQgbWUuIFRoZSBzaWxlbmNlIGRpZC4='
    },
    {
      id: '005',
      title: 'The unsigned copy',
      date: '2010-10-28',
      hash: '42e6b7d0391a',
      status: 'UNVERIFIED',
      kind: 'open',
      blocks: [
        'I stopped signing the cards. Then I stopped carrying them. I left no forwarding line, not because I wanted to be found by no one, but because every name I used made someone else answer for me.',
        'The next key was not written in this record. The stylesheet kept it in a different alphabet.'
      ]
    },
    {
      id: '006',
      title: 'What I watch',
      date: '2011-01-07',
      hash: 'c1830a5e74bf',
      status: 'VERIFIED',
      kind: 'key',
      key: 'donotask',
      payload: 'TGVhdmluZyBkaWQgbm90IG1ha2UgbWUgZGlmZmljdWx0IHRvIGZpbmQuIEl0IG1hZGUgbXkgbmFtZSBzdG9wIGFycml2aW5nIGJlZm9yZSBtZS4gTm93IEkgd2F0Y2ggdGhlIG1vbWVudCBiZWZvcmUgYSBtZXNzYWdlIGlzIHNlbnQsIGFuZCB0aGUgcXVpZXQgYWZ0ZXIgaXQgaXMgZXJhc2VkLiBJIGRvIG5vdCBrZWVwIHRoZSB3b3Jkcy4gSSBkbyBub3QgY291bnQgdGhlIHBlb3BsZS4gVGhlIG9ubHkgcmVjb3JkIEkgdHJ1c3QgaXMgdGhlIG9uZSBJIGNhbiBsZXQgZ28u'
    },
    {
      id: '007',
      title: 'The last card',
      date: '2011-01-07',
      hash: '0fe39b6d24a1',
      status: 'PURGED',
      kind: 'open',
      blocks: [
        {
          parts: [
            'The last card had three lines. The first was ',
            { redacted: 'you do not have to be remembered.' },
            ' The second was ',
            { redacted: 'leave room for the next person.' },
            ' The third was only a mark where a name might have gone.'
          ]
        },
        'I used to think the missing words were a test. They were just missing.'
      ]
    },
    {
      id: '008',
      title: 'The unlisted room',
      date: '2011-01-08',
      hash: '31a5c908de72',
      status: 'UNVERIFIED',
      kind: 'hidden',
      blocks: [
        'The room I remember is not a room. It is the space left around a blank line: a place where no one has to sign, answer, or stay. I kept its outline because I once thought every absence needed an explanation.'
      ]
    },
    {
      id: '009',
      title: 'The reflection',
      date: '2011-01-08',
      hash: 'e7b3164a0d52',
      status: 'VERIFIED',
      kind: 'final',
      payload: 'SSBzYWlkLCAiSSBhbSBub3QgYSBoYWNrZXIuIEkgYW0gYSBtaXJyb3IuIiBJIHVzZWQgaXQgdG8gbWFrZSBkaXN0YW5jZSBzb3VuZCBsaWtlIGhvbmVzdHkuIEJ1dCBhIG1pcnJvciBkb2VzIG5vdCBoaWRlIHRoZSBwZXJzb24gbG9va2luZyBpbnRvIGl0LiBUaGUgb25lIEkgaGFkIGJlZW4gd2F0Y2hpbmcgYWxsIGFsb25nIHdhcyBteXNlbGYu'
    }
  ]

  function makeElement(tag, className, text) {
    const element = document.createElement(tag)
    if (className) element.className = className
    if (text !== undefined) element.textContent = text
    return element
  }

  function announce(message) {
    const status = document.getElementById('archive-status')
    if (status) status.textContent = message
  }

  function saveFound() {
    localStorage.setItem(progressKey, [...found].sort().join(','))
  }

  function decodePayload(payload) {
    const bytes = Uint8Array.from(atob(payload), (character) => character.charCodeAt(0))
    return new TextDecoder().decode(bytes)
  }

  function normalizeKey(value) {
    return value.toLowerCase().replace(/[^a-z0-9]/g, '')
  }

  function allChaptersFound() {
    return requiredIds.every((id) => found.has(id))
  }

  function markFound(id, details) {
    if (!found.has(id)) {
      found.add(id)
      saveFound()
    }
    if (details) details.classList.add('is-found')
    updateProgress()
  }

  function updateProgress() {
    const count = requiredIds.filter((id) => found.has(id)).length
    const progress = document.getElementById('archive-progress')
    const label = document.getElementById('progress-label')
    if (progress) progress.value = count
    if (label) label.textContent = `${count} / ${requiredIds.length}`

    const final = document.querySelector('[data-entry-id="009"]')
    if (!final) return
    const ready = allChaptersFound()
    const badge = final.querySelector('.record-access')
    const summary = final.querySelector('summary')
    const body = final.querySelector('.record-body')
    if (badge) badge.textContent = ready ? 'OPEN' : 'SEALED'
    if (summary) summary.setAttribute('aria-disabled', String(!ready))
    if (ready && body && !body.querySelector('.final-fragment')) {
      const notice = body.querySelector('.final-lock')
      if (notice) notice.remove()
      body.append(makeElement('p', 'final-fragment', decodePayload(records[9].payload)))
      final.classList.remove('is-locked')
    }
  }

  function makeRedaction(text) {
    const button = makeElement('button', 'redaction')
    button.type = 'button'
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-label', 'Reveal redacted text')

    const cover = makeElement('span', 'redaction-cover', '████████')
    cover.setAttribute('aria-hidden', 'true')
    const revealed = makeElement('span', 'redaction-text', text)
    revealed.setAttribute('aria-hidden', 'true')
    button.append(cover, revealed)
    return button
  }

  function appendBlock(container, block) {
    const paragraph = makeElement('p')
    if (typeof block === 'string') {
      paragraph.textContent = block
    } else if (block.puzzle) {
      paragraph.className = 'puzzle-clue'
      paragraph.append(document.createTextNode(block.puzzle))
      paragraph.append(makeElement('code', '', block.code))
    } else {
      for (const part of block.parts) {
        paragraph.append(typeof part === 'string'
          ? document.createTextNode(part)
          : makeRedaction(part.redacted))
      }
    }
    container.append(paragraph)
  }

  function makeMetadata(record) {
    const metadata = makeElement('dl', 'record-meta')
    const fields = [
      ['DATE', makeElement('time', '', record.date)],
      ['FILE HASH', document.createTextNode(record.hash)],
      ['STATUS', document.createTextNode(record.status)]
    ]

    for (const [label, value] of fields) {
      const group = makeElement('div')
      group.append(makeElement('dt', '', label))
      const detail = makeElement('dd')
      if (value.nodeName === 'TIME') value.dateTime = record.date
      detail.append(value)
      group.append(detail)
      metadata.append(group)
    }
    return metadata
  }

  function accessText(record) {
    if (record.kind === 'key') return found.has(record.id) ? 'OPEN' : 'LOCKED'
    if (record.kind === 'hidden') return hiddenUnlocked ? 'UNLISTED' : 'MISSING'
    if (record.kind === 'final') return allChaptersFound() ? 'OPEN' : 'SEALED'
    return 'OPEN'
  }

  function appendKeyForm(body, record, details) {
    const form = makeElement('form', 'key-form')
    form.setAttribute('aria-label', `Unlock record ${record.id}`)

    const inputId = `key-${record.id}`
    const label = makeElement('label', '', `KEY / RECORD ${record.id}`)
    label.htmlFor = inputId
    const input = makeElement('input')
    input.id = inputId
    input.name = 'key'
    input.type = 'text'
    input.autocomplete = 'off'
    input.autocapitalize = 'none'
    input.spellcheck = false
    input.required = true
    input.setAttribute('aria-describedby', `${inputId}-message`)

    const submit = makeElement('button', '', 'Open record')
    submit.type = 'submit'
    const message = makeElement('p', 'key-message')
    message.id = `${inputId}-message`
    message.setAttribute('role', 'status')
    message.setAttribute('aria-live', 'polite')

    form.append(label, input, submit, message)
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (normalizeKey(input.value) !== normalizeKey(record.key)) {
        message.textContent = 'No match. The note stays folded.'
        input.focus()
        return
      }

      const fragment = makeElement('p', 'chapter-fragment', decodePayload(record.payload))
      form.replaceWith(fragment)
      const badge = details.querySelector('.record-access')
      if (badge) badge.textContent = 'OPEN'
      markFound(record.id, details)
      announce(`Record ${record.id} opened.`)
    })
    body.append(form)
  }

  function createRecord(record, wasOpen = false) {
    const details = makeElement('details', 'record')
    details.dataset.entryId = record.id
    details.open = wasOpen

    const summary = makeElement('summary')
    const row = makeElement('span', 'record-summary')
    row.append(makeElement('span', 'record-number', record.id))
    row.append(makeElement('span', 'record-title', record.title))
    row.append(makeElement('span', 'record-access', accessText(record)))
    summary.append(row)
    details.append(summary)

    const body = makeElement('div', 'record-body')
    body.append(makeMetadata(record))

    if (record.kind === 'key') {
      if (found.has(record.id)) {
        body.append(makeElement('p', 'chapter-fragment', decodePayload(record.payload)))
      } else {
        appendKeyForm(body, record, details)
      }
    } else if (record.kind === 'hidden') {
      if (hiddenUnlocked) {
        for (const block of record.blocks) appendBlock(body, block)
      } else {
        body.append(makeElement('p', 'hidden-prompt', 'No title was filed here. The footer knows how to count.'))
      }
    } else if (record.kind === 'final') {
      if (allChaptersFound()) {
        body.append(makeElement('p', 'final-fragment', decodePayload(record.payload)))
      } else {
        details.classList.add('is-locked')
        body.append(makeElement('p', 'final-lock', 'Sealed until records 000 through 008 have all been found.'))
      }
      summary.setAttribute('aria-disabled', String(!allChaptersFound()))
      summary.addEventListener('click', (event) => {
        if (!allChaptersFound()) {
          event.preventDefault()
          announce('The final record remains sealed. Find records 000 through 008 first.')
        }
      })
    } else {
      for (const block of record.blocks) appendBlock(body, block)
    }

    details.append(body)
    details.addEventListener('toggle', () => {
      if (!details.open) return
      if (record.kind === 'open' || (record.kind === 'hidden' && hiddenUnlocked)) {
        markFound(record.id, details)
      }
      if (record.kind === 'final' && allChaptersFound()) {
        announce('The final record is open.')
      }
    })
    return details
  }

  function initVault() {
    const list = document.getElementById('record-index')
    if (!list) return

    function render() {
      const openIds = new Set(
        [...list.querySelectorAll('details[open]')].map((details) => details.dataset.entryId)
      )
      list.replaceChildren(...records.map((record) => createRecord(record, openIds.has(record.id))))
      updateProgress()
    }

    render()
    document.addEventListener('archive:hidden-unlocked', () => {
      const current = list.querySelector('[data-entry-id="008"]')
      if (!current) return
      const replacement = createRecord(records[8], current.open)
      current.replaceWith(replacement)
      updateProgress()
    })
  }

  function unlockHiddenRecord() {
    if (hiddenUnlocked) {
      announce('The unlisted record is already in the index.')
      return
    }
    hiddenUnlocked = true
    localStorage.setItem(hiddenKey, 'yes')
    announce('A missing record has been added to the Vault.')
    document.dispatchEvent(new Event('archive:hidden-unlocked'))
  }

  let footerCount = 0
  let footerTimer
  document.querySelectorAll('.footer-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      footerCount += 1
      window.clearTimeout(footerTimer)
      footerTimer = window.setTimeout(() => {
        footerCount = 0
      }, 2200)
      if (footerCount >= 3) {
        footerCount = 0
        unlockHiddenRecord()
      }
    })
  })

  const keySequence = ['a', 'r', 'c', 'h', 'i', 'v', 'e']
  let sequencePosition = 0
  window.addEventListener('keydown', (event) => {
    const target = event.target
    if (event.altKey || event.ctrlKey || event.metaKey
      || (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]'))) return
    const key = event.key.toLowerCase()
    sequencePosition = key === keySequence[sequencePosition]
      ? sequencePosition + 1
      : key === keySequence[0] ? 1 : 0
    if (sequencePosition === keySequence.length) {
      sequencePosition = 0
      unlockHiddenRecord()
    }
  })

  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const button = target.closest('.redaction')
    if (!button) return
    const revealed = button.classList.toggle('is-revealed')
    const text = button.querySelector('.redaction-text').textContent
    button.setAttribute('aria-expanded', String(revealed))
    button.setAttribute('aria-label', revealed ? `Redacted text: ${text}` : 'Reveal redacted text')
  })

  initVault()
  console.log('[archive] The stylesheet kept a copy the catalog could not hold.')
})()
