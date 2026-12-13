/* ===================================================================
 * "Yunxi Middle School · The Unfiled Semester" — web puzzle (English)
 *
 * Borrowed mechanics (not content):
 *   · Disguised as a school website; free browsing across notices/archives
 *   · Page number in the corner — bigger means closer to the truth
 *   · Clues on the page, no source inspection needed
 *   · Key info spread across pages; red herrings included
 *   · One twist at the end
 *
 * Original story:
 *   Two students of the Class of 2003 were "deleted" from every record.
 *   The player assumes an accident — until they learn it was deliberate.
 * =================================================================== */

var ARG_DATA = {
  site: {
    school: 'Yunxi Middle School',
    schoolEn: 'YUNXI MIDDLE SCHOOL',
    slogan: 'Virtue · Diligence · Truth · Innovation',
    founded: '1958',
    motto: 'Let every child be seen'
  },

  pages: [
    {
      id: 'home',
      code: '001',
      title: 'Home',
      nav: 'Home',
      content:
        '<p class="hero-title">Yunxi Middle School</p>' +
        '<p class="hero-sub">FOUNDED 1958</p>' +
        '<p>Welcome to the official website of Yunxi Middle School. The site was redesigned in September 2024.</p>' +
        '<div class="notice-box">' +
        '<div class="nb-title">Latest notices</div>' +
        '<p>· <a href="#" data-goto="news-2024">Autumn 2024 semester arrangements</a></p>' +
        '<p>· <a href="#" data-goto="archive">Digital archives now online</a></p>' +
        '<p>· <a href="#" data-goto="clubs">2024 club recruitment results</a></p>' +
        '</div>' +
        '<p class="dim">You are a recent graduate. Lately you keep dreaming about the friend you were closest to in high school — yet scrolling through your contacts, you realise you never even saved her number.</p>' +
        '<p class="dim">Her name was <strong>Lin Wan</strong>. Class of 2003. You vaguely remember that in the year before the university entrance exam, she became strange.</p>',
      autoNext: 'archive'
    },

    {
      id: 'archive',
      code: '002',
      title: 'Archives · Digital Archive',
      nav: 'Archives',
      content:
        '<p>Archives are filed by year: class rosters, graduation photos and campus activity records.</p>' +
        '<div class="year-grid">' +
        '<a href="#" data-goto="y2003">Class of 2003</a>' +
        '<a href="#" data-goto="y2002">Class of 2002</a>' +
        '<a href="#" data-goto="y2004">Class of 2004</a>' +
        '</div>' +
        '<p class="dim">(Editor\'s note: the Class of 2003 records are being processed; some pages may display incorrectly.)</p>',
      autoNext: 'y2003'
    },

    {
      id: 'y2003',
      code: '003',
      title: 'Class of 2003 · Grade 12 Class 2 roster',
      nav: 'Class of 2003',
      content:
        '<p>Class of 2003, Grade 12 Class 2 · Homeroom teacher: Chen Yulan</p>' +
        '<table class="roster">' +
        '<tr><th>Student ID</th><th>Name</th><th>Note</th></tr>' +
        '<tr><td>030201</td><td>Zhou Zhiyao</td><td></td></tr>' +
        '<tr><td>030202</td><td>Lin Wan</td><td></td></tr>' +
        '<tr><td>030203</td><td class="blank">□□□</td><td class="warn">Record missing</td></tr>' +
        '<tr><td>030204</td><td>Xu Chengyu</td><td></td></tr>' +
        '<tr><td>030205</td><td class="blank">□□□</td><td class="warn">Record missing</td></tr>' +
        '<tr><td>030206</td><td>Su Nian</td><td></td></tr>' +
        '</table>' +
        '<p class="dim">Your eyes stop at 030202 — <strong>Lin Wan</strong>. She is still on the roster. Everything looks normal.</p>' +
        '<p class="dim">But 030203 and 030205 have their names blacked out; the note simply reads "Record missing".</p>' +
        '<p class="dim">At the bottom there is a nearly invisible line: <span class="faint">→ grade notice (June 2003)</span></p>',
      puzzle: {
        question: 'How many students in this roster have a "missing" record?',
        placeholder: 'Enter a number',
        answers: ['2', 'two'],
        hints: [
          'Look at the "Note" column.',
          'Two names are blacked out with "Record missing".',
          '030203 and 030205 — that is 2.'
        ],
        solvedText: '2 students were erased: 030203 and 030205.',
        unlock: 'notice-2003'
      }
    },

    {
      id: 'notice-2003',
      code: '004',
      title: 'Class of 2003 · Grade notice',
      nav: '2003 notice',
      content:
        '<p class="doc-title">Supplementary notice on graduation work, Class of 2003</p>' +
        '<p class="doc-meta">Posted: June 18, 2003</p>' +
        '<p>1. The graduation ceremony is set for 3 p.m. on June 20, in the school auditorium.</p>' +
        '<p>2. The "Comprehensive Skills Activity" scheduled for the afternoon of June 18 is cancelled. Students are <strong>asked not to go to the Science Building area</strong> that afternoon; equipment maintenance will be carried out there.</p>' +
        '<p>3. Please complete departure formalities.</p>' +
        '<div class="clue-inline">Beside the official seal, someone pencilled a string of digits: <span class="mono">2003-06-18-15</span></div>' +
        '<p class="dim">"Equipment maintenance" — but the notice never says which equipment.</p>',
      puzzle: {
        question: 'Which area does the notice tell students not to go to that afternoon?',
        placeholder: 'Enter the area name',
        answers: ['Science Building', 'the Science Building', 'science building'],
        hints: [
          'Read point 2.',
          'The notice asks students not to go to a certain area.',
          'The answer is "Science Building".'
        ],
        solvedText: 'The Science Building area — sealed that afternoon.',
        unlock: 'student-030203'
      }
    },

    {
      id: 'student-030203',
      code: '005',
      title: 'Student record · 030203',
      nav: 'Record 030203',
      content:
        '<p>Name: <span class="redacted">[blacked out]</span>　ID: 030203</p>' +
        '<p>Class: Class of 2003, Grade 12 Class 2</p>' +
        '<p>Enrolled: Sep 2000　Departed: <span class="warn">June 18, 2003 · reason unknown</span></p>' +
        '<p>Family contact: <span class="redacted">[blacked out]</span></p>' +
        '<p class="dim">A scanned note is tucked in, in a neat hand:</p>' +
        '<div class="note-card">' +
        '"If anyone sees this note, please tell Zhou Zhiyao:<br>' +
        '　　I\'ve gone to <strong>the usual place</strong> with her. Don\'t worry.<br>' +
        '　　　　　　　　　　　　　　— June 18, afternoon"' +
        '</div>' +
        '<p class="dim">The signature has been cut off. But "Zhou Zhiyao" is 030201 in the roster.</p>',
      puzzle: {
        question: 'When did this student last leave school? (format 2003-06-18)',
        placeholder: '2003-06-18',
        answers: ['2003-06-18', '20030618', 'june 18 2003', 'june 18, 2003', '2003.6.18', '06-18'],
        hints: [
          'Look at the "Departed" line.',
          'The date is the same as the grade notice.',
          'The answer is 2003-06-18.'
        ],
        solvedText: 'June 18, 2003 — the same afternoon as the notice.',
        unlock: 'photo-2003'
      }
    },

    {
      id: 'photo-2003',
      code: '006',
      title: 'Class of 2003 · Graduation photo',
      nav: 'Graduation photo',
      content:
        '<p>Caption: Class of 2003, Grade 12 Class 2 graduation photo, taken June 19, 2003, at the school gate.</p>' +
        '<div class="photo-frame">' +
        '<div class="photo-mock">' +
        '<div class="pm-row">●●●●●●●●</div>' +
        '<div class="pm-row">●●●●●<span class="pm-gap">□</span>●●</div>' +
        '<div class="pm-row">●●●●●●●●</div>' +
        '</div>' +
        '<p class="photo-cap">An empty space in the middle of the second row — nobody stands there.</p>' +
        '</div>' +
        '<div class="note-card">On the back, pencilled: "One person is missing. We all know who. But no one dares to mention it."</div>' +
        '<p class="dim">Wait — the caption says "Grade 12 Class 2", and the roster has 6 students. Yet one place in the photo is empty.</p>',
      puzzle: {
        question: 'The note on the back of the photo says how many people are "missing"?',
        placeholder: 'Enter a number',
        answers: ['1', 'one'],
        hints: [
          'Read the note carefully — it says how many.',
          'It differs from the two "missing" records — read the exact wording.',
          'The back says "One person is missing" — the answer is 1.'
        ],
        solvedText: 'The back says "one person missing" — but the roster has two records missing. A contradiction.',
        unlock: 'teacher-chen'
      }
    },

    {
      id: 'teacher-chen',
      code: '007',
      title: 'Staff record · Chen Yulan',
      nav: 'Staff record',
      content:
        '<p>Name: Chen Yulan　Role: Chinese teacher · homeroom teacher of Grade 12 Class 2, Class of 2003</p>' +
        '<p>Years: 1985 – 2004　Left: <span class="warn">July 2004, resigned voluntarily</span></p>' +
        '<p class="dim">An unsent letter to the principal is attached:</p>' +
        '<div class="note-card">' +
        '"Thirty years teaching and I have never seen anything like it.<br><br>' +
        'Those two children did not transfer. On that June 18 afternoon they never went into the Science Building by themselves —<br>' +
        '<strong>they were summoned there.</strong><br><br>' +
        'Someone cleared everyone out in advance. I checked the duty roster; the teacher on duty was swapped at the last minute.<br>' +
        'I signed a confidentiality agreement. But I cannot get past this.<br>' +
        '　　— Chen Yulan, June 2004"' +
        '</div>' +
        '<p class="dim">"Summoned" — not trespassing. Someone called them there.</p>',
      puzzle: {
        question: 'According to Chen\'s letter, how did the two children end up in the Science Building?',
        placeholder: 'one word: summoned / trespassed / wandered…',
        answers: ['summoned', 'were summoned', 'called', 'were called', 'invited'],
        hints: [
          'Read the bolded sentence.',
          'Not "trespassing" — someone had them come.',
          'The answer is "summoned" (called there).'
        ],
        solvedText: '"Summoned" — not an accident, but an appointment.',
        unlock: 'duty-roster'
      }
    },

    {
      id: 'duty-roster',
      code: '008',
      title: 'Class of 2003 · June duty roster',
      nav: 'Duty roster',
      content:
        '<p class="doc-title">June 2003 · Teacher duty schedule</p>' +
        '<p class="doc-meta">(Academic affairs archive)</p>' +
        '<table class="roster">' +
        '<tr><th>Date</th><th>Teacher on duty</th><th>Note</th></tr>' +
        '<tr><td>6/16</td><td>Wang Jianguo</td><td></td></tr>' +
        '<tr><td>6/17</td><td>Liu Min</td><td></td></tr>' +
        '<tr><td>6/18</td><td class="warn">(crossed out) Zhao Guoqiang</td><td class="warn">Changed to: Sun Liping</td></tr>' +
        '<tr><td>6/19</td><td>Liu Min</td><td></td></tr>' +
        '</table>' +
        '<p class="dim">On June 18 the duty teacher was <strong>Zhao Guoqiang</strong>, swapped at the last minute for <strong>Sun Liping</strong>.</p>' +
        '<p class="dim">Sun Liping — the <strong>equipment manager</strong> of the Science Building.</p>' +
        '<div class="clue-inline">A small line below: <span class="faint">6/18 shift-change form, approved by the principal\'s office</span></div>',
      puzzle: {
        question: 'Who took over duty on June 18? (name)',
        placeholder: 'Enter the name',
        answers: ['Sun Liping', 'sun liping'],
        hints: [
          'Look at the "Note" on the 6/18 row.',
          'Zhao Guoqiang was replaced by someone.',
          'The answer is "Sun Liping".'
        ],
        solvedText: 'Sun Liping — the Science Building equipment manager, who took duty that day.',
        unlock: 'principal-letter'
      }
    },

    {
      id: 'principal-letter',
      code: '009',
      title: 'Unfiled letter · Principal\'s office',
      nav: 'Principal\'s letter',
      content:
        '<p class="warn-big">⚠ This file appears in no public section</p>' +
        '<p>Document no.: 2003-06-18-15 (matches the digits in the notice footer)</p>' +
        '<p class="dim">A private letter from the principal to Sun Liping, buried deep in the archive:</p>' +
        '<div class="note-card">' +
        '"Liping:<br><br>' +
        'It\'s done. The two students were injured a little; already sent to the provincial city. I used the <span class="mono">compensation money</span> to keep the parents quiet.<br>' +
        'The <strong>equipment funding</strong> for the Science Building\'s third floor will come through this quarter.<br><br>' +
        'Remember: to the outside, it was only a "ventilation system accident". Say nothing more.<br>' +
        'I changed the duty roster too.<br>' +
        '　　— The Principal"' +
        '</div>' +
        '<p class="dim">"Equipment funding"… you remember the brand-new "Science Building Equipment Donation" plaque at the school gate.</p>' +
        '<p class="dim">Donor: <strong>Sun Liping</strong>.</p>',
      puzzle: {
        question: 'The "equipment funding" in this letter suggests the accident was really what? (one word: accident / deal)',
        placeholder: 'accident or deal',
        answers: ['deal', 'a deal', 'not an accident', 'deliberate', 'trade'],
        hints: [
          'Notice "equipment funding" and "kept the parents quiet".',
          'This was not an accident — money was involved.',
          'The answer is "deal" — trading students for equipment funding.'
        ],
        solvedText: 'A deal — not an accident, but a trade of lives for equipment funding.',
        unlock: 'final-summary'
      }
    },

    {
      id: 'final-summary',
      code: '010',
      title: 'Your investigation notes',
      nav: 'Investigation notes',
      content:
        '<p>You spread all the clues on the table and pieced it together again.</p>' +
        '<div class="note-card mono-block">' +
        'June 18, 2003, afternoon —<br>' +
        '· the school "happened" to cancel activities and clear the Science Building<br>' +
        '· the duty teacher was swapped for equipment manager Sun Liping<br>' +
        '· two students "were summoned" to the third floor<br>' +
        '· a "ventilation system" accident left them injured<br>' +
        '· the principal silenced them with compensation; Sun "donated" equipment funding<br>' +
        '· both students\' records were deleted to "missing"<br>' +
        '· the photo back says "one person is missing" — a third student who knew, and later transferred away' +
        '</div>' +
        '<p class="dim">Wait. "One person is missing" — the gap in the photo is not a vanished student, but <strong>a third insider</strong>.</p>' +
        '<p class="dim">That person transferred away right after the photo was taken. He or she was the only one who knew the whole truth — and chose silence.</p>' +
        '<p class="dim">You think of Lin Wan. She is in that photo too. Where is she standing?</p>',
      puzzle: {
        question: 'The third insider — what ultimately happened to them? (one word: transferred / died / vanished)',
        placeholder: 'transferred / died / vanished',
        answers: ['transferred', 'transfer', 'transferred away'],
        hints: [
          'Your notes mention it in the last line.',
          'That person "right after the photo was taken…".',
          'The answer is "transferred".'
        ],
        solvedText: 'Transferred — the insider left, taking or hiding the last secret.',
        unlock: 'choice'
      }
    },

    {
      id: 'choice',
      code: '010.5',
      title: 'What will you do',
      nav: 'Choice',
      content:
        '<p>The truth is in your hands. Twenty years ago two students were "deleted"; the principal and Sun Liping remain untouched. Sun still teaches IT at the school.</p>' +
        '<p>You stare at the screen, fingers hovering over the keyboard.</p>' +
        '<p class="dim">What will you do with this truth?</p>' +
        '<div class="note-card">' +
        '· If you have browsed every corner of the site (including the 2002/2004 rosters, clubs, and the 2024 notice),<br>' +
        '　you may see a path no one else can.' +
        '</div>',
      puzzle: {
        question: 'Choose your ending',
        choices: [
          { label: '① Hand the evidence to the media and let the truth come out', next: 'ending:A' },
          { label: '② Contact Lin Wan\'s family and quietly tell them everything', next: 'ending:B' },
          { label: '③ Do nothing — close the laptop and let it sleep', next: 'ending:C' },
          { label: '④ Go back to that afternoon in 2003 — stop her before the accident', next: 'ending:hidden' }
        ]
      }
    },

    /* ===== Red herrings / ambient pages ===== */
    {
      id: 'news-2024',
      code: 'A01',
      title: 'Autumn 2024 opening notice',
      nav: '2024 notice',
      content:
        '<p class="doc-title">Autumn 2024 semester arrangements</p>' +
        '<p class="doc-meta">August 28, 2024</p>' +
        '<p>All staff and students: the new semester begins September 2. Grade 10 military training runs September 5–11.</p>' +
        '<p class="dim">An ordinary modern notice, unrelated to 2003. You move on.</p>' +
        '<p><a href="#" data-goto="home">← Back to home</a></p>',
      puzzle: null
    },

    {
      id: 'clubs',
      code: 'A02',
      title: '2024 club recruitment results',
      nav: 'Club recruitment',
      content:
        '<p>2024 club recruitment results.</p>' +
        '<p>· Programming club: 23 admitted<br>· Literature club: 18<br>· Debate club: 12</p>' +
        '<p class="dim">In the programming club\'s mentor list you spot a familiar name: <strong>Sun Liping</strong>.</p>' +
        '<p class="dim">He is now an IT teacher. Twenty years on, he is still here.</p>' +
        '<p><a href="#" data-goto="home">← Back to home</a></p>',
      puzzle: null
    },

    {
      id: 'y2002',
      code: 'A03',
      title: 'Class of 2002 · Grade 12 Class 2 roster',
      nav: 'Class of 2002',
      content:
        '<p>Class of 2002 roster — complete.</p>' +
        '<p class="dim">You scan it; nothing missing, no link to 2003.</p>' +
        '<p class="dim">A red herring — not every year hides a secret.</p>' +
        '<p><a href="#" data-goto="archive">← Back to archives</a></p>',
      puzzle: null
    },

    {
      id: 'y2004',
      code: 'A04',
      title: 'Class of 2004 · Grade 12 Class 2 roster',
      nav: 'Class of 2004',
      content:
        '<p>Class of 2004 roster.</p>' +
        '<p class="dim">One name stands out — <strong>Zhou Zhiyao</strong>.</p>' +
        '<p class="dim">Wait, wasn\'t Zhou Zhiyao in the Class of 2003? Why is she on the 2004 list?</p>' +
        '<p class="dim">You remember — Zhou Zhiyao repeated a year. Her best friend Lin Wan graduated in 2003.</p>' +
        '<p class="dim">The note on 6/18 was written to "Zhou Zhiyao". But she only graduated in 2004… so what was she doing at school on June 18, 2003?</p>' +
        '<p><a href="#" data-goto="archive">← Back to archives</a></p>',
      puzzle: null
    }
  ],

  endings: {
    A: {
      code: '011-A',
      name: 'Exposed',
      title: 'Epilogue · The Report',
      content:
        '<p class="hero-title">It made the news</p>' +
        '<p>You anonymously sent the full chain of evidence — the duty roster, the principal\'s letter, the equipment-donation record, the two erased student files — to three media outlets and the education bureau.</p>' +
        '<p>Seven days later, a local paper ran a full-page story: "The Science Building accident twenty years ago, and a sum of money that cannot be accounted for."</p>' +
        '<p>Sun Liping was suspended pending investigation. The retired principal was taken from a care home for questioning.</p>' +
        '<p>The two injured students had long lived in the provincial city. One of them contacted a reporter and said: "Thank you for remembering."</p>' +
        '<p class="dim">But some online cursed you — "It\'s been twenty years, what\'s the point?"</p>' +
        '<p class="dim">You close the comments. At least those two names are back in the public record.</p>' +
        '<p class="ending-mark">(Ending A · Exposed · End)</p>'
    },
    B: {
      code: '011-B',
      name: 'Told',
      title: 'Epilogue · A Phone Call',
      content:
        '<p class="hero-title">I told no one in the media</p>' +
        '<p>It took you a long time to find Lin Wan\'s family\'s current address.</p>' +
        '<p>Her mother answered. You said you were once her classmate and asked how she was.</p>' +
        '<p>There was a long silence. Then the mother said softly: "She… has never been well. All these years, she won\'t talk about school."</p>' +
        '<p>You did not tell the whole truth. You only said: "Lin Wan did nothing wrong back then. Many people never knew what she went through."</p>' +
        '<p>The mother wept. She said it was the first time in twenty years anyone had said that.</p>' +
        '<p class="dim">Sometimes public justice matters less than a "it wasn\'t your fault", twenty years late.</p>' +
        '<p class="dim">You did not expose the truth to the world. But at least one family knows.</p>' +
        '<p class="ending-mark">(Ending B · Told · End)</p>'
    },
    C: {
      code: '011-C',
      name: 'Silence',
      title: 'Epilogue · Power Off',
      content:
        '<p class="hero-title">You pressed the power button</p>' +
        '<p>The room went eerily quiet as the screen darkened.</p>' +
        '<p>You thought about a lot. About reporting it, about telling Lin Wan\'s family, about writing it all down.</p>' +
        '<p>In the end, you did nothing.</p>' +
        '<p>The next day you went to work as usual. On the subway you scrolled past an old piece: "A school tidies its history; old alumni return to visit."</p>' +
        '<p>You swiped past.</p>' +
        '<p class="dim">Some truths, even when known, are still forgotten.</p>' +
        '<p class="dim">The two blacked-out names keep lying deep in the archive. Along with everything you found tonight, they sleep.</p>' +
        '<p class="ending-mark">(Ending C · Silence · End)</p>'
    },
    hidden: {
      code: '011-★',
      name: 'Rewind',
      title: 'Epilogue · The Usual Place',
      content:
        '<p class="hero-title">If only it could start over</p>' +
        '<p>You browsed every page. The 2002 roster, the 2004 roster, the 2024 club recruitment, that ordinary opening notice…</p>' +
        '<p>And then you noticed something no one else would: <strong>Zhou Zhiyao, Class of 2004</strong>.</p>' +
        '<p>On June 18, 2003, Zhou Zhiyao was still at school (she had repeated a year). The note was written to her — "I\'ve gone to the usual place".</p>' +
        '<p>But that afternoon, Zhou Zhiyao actually went to meet her.</p>' +
        '<p>You reread every clue and pieced together one last possibility: if that afternoon someone had reached the Science Building first and called the two students out —</p>' +
        '<p class="hero-title" style="font-size:19px;margin-top:18px">the accident would never have happened.</p>' +
        '<p>At the end of your notes you write one line: "Tell Zhou Zhiyao — don\'t go to the usual place. Say someone is waiting for her at the school gate."</p>' +
        '<p class="dim">It is a wish that can never come true. That afternoon twenty years ago, no one stopped them.</p>' +
        '<p class="dim">But at least, in this version of the file, Lin Wan is alive.</p>' +
        '<p class="dim">She stands at the gate, waiting for you.</p>' +
        '<p class="ending-mark">(Hidden Ending · Rewind · End)</p>' +
        '<p class="dim" style="font-size:12px;margin-top:16px">※ A hidden ending unlocked by exploring every page.</p>'
    }
  },

  ending: {
    code: '011-A',
    title: 'Epilogue',
    content: '<p>(see endings)</p>'
  }
};
