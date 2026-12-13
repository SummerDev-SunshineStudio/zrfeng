/* ===================================================================
 * "Yunxi Middle School · The Unfiled Semester" — web puzzle (English)
 *
 * Borrowed mechanics (not content):
 *   · Disguised as a school website; players search notices / archives to advance
 *   · Each page has a number in the corner — bigger means closer to the truth
 *   · All clues are on the page, no need to inspect source
 *   · Information is spread across pages and must be cross-checked
 *
 * Original story:
 *   A 2003 graduate returns and finds a batch of "unfindable" students on the
 *   school site — all last seen on the same June afternoon in 2003.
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
        '<p>Welcome to the official website of Yunxi Middle School. The site was redesigned in September 2024. For historical materials, please visit the Archives section.</p>' +
        '<div class="notice-box">' +
        '<div class="nb-title">Latest notices</div>' +
        '<p>· <a href="#" data-goto="notice-2024">Autumn 2024 semester arrangements</a></p>' +
        '<p>· <a href="#" data-goto="archive">Digital archives now online</a></p>' +
        '</div>' +
        '<p class="dim">Tip: all historical pages live in the Archives, filed by year. Some files seem to be… missing pages.</p>',
      autoNext: null
    },

    {
      id: 'archive',
      code: '002',
      title: 'Archives · Digital Archive',
      nav: 'Archives',
      content:
        '<p>Archive files are filed by year. Class rosters and graduation photos from 1958–2024 are available.</p>' +
        '<div class="year-grid">' +
        '<a href="#" data-goto="y2003">Class of 2003</a>' +
        '<a href="#" data-goto="y2004">Class of 2004</a>' +
        '<a href="#" data-goto="y2002">Class of 2002</a>' +
        '</div>' +
        '<p class="dim">(Editor\'s note: the Class of 2003 records are being processed; some pages may display incorrectly.)</p>',
      autoNext: 'y2003'
    },

    {
      id: 'y2003',
      code: '003',
      title: 'Class of 2003 · Grade 12, Class 2 roster',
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
        '<p class="dim">Students 030203 and 030205 have their names blacked out, and the note column just says "Record missing".</p>' +
        '<p class="dim">At the bottom there is a nearly invisible line: <span class="faint">see the Class of 2003 grade notice</span></p>',
      puzzle: {
        question: 'How many students in this class have a "missing" record?',
        placeholder: 'Enter a number',
        answers: ['2', 'two'],
        hints: [
          'Look carefully at the Student ID and Note columns.',
          'Some names are blacked out and the note says "Record missing".',
          '030203 and 030205 — that is 2.'
        ],
        solvedText: '2 students are "unfindable": 030203 and 030205.',
        unlock: 'notice-2003'
      }
    },

    {
      id: 'notice-2003',
      code: '004',
      title: 'Class of 2003 · Grade notice',
      nav: '2003 notice',
      content:
        '<p class="doc-title">Yunxi Middle School — Class of 2003 graduation ceremony</p>' +
        '<p class="doc-meta">Posted: June 18, 2003</p>' +
        '<p>The graduation ceremony for the Class of 2003 will be held at 3 p.m. on June 20 in the school auditorium. All graduates are expected to attend.</p>' +
        '<p>In addition: the "Comprehensive Skills Activity" originally scheduled for the afternoon of June 18 is cancelled. Students are asked <strong>not to go to the third floor of the Science Building</strong> that afternoon.</p>' +
        '<p class="dim">Note: the wording is odd — "do not go there"? Why single out the Science Building\'s third floor?</p>' +
        '<div class="clue-inline">In the page footer there is a string of handwritten digits, apparently added later: <span class="mono">2003-06-18-15</span></div>',
      puzzle: {
        question: 'Where does the notice tell students not to go? (full location)',
        placeholder: 'e.g. X Building, Y floor',
        answers: ['third floor of the Science Building', 'Science Building third floor', 'Science Building 3rd floor', 'the third floor of the science building'],
        hints: [
          'The second paragraph mentions a cancelled activity.',
          'The notice explicitly tells students not to go somewhere.',
          'The answer is "third floor of the Science Building".'
        ],
        solvedText: 'The third floor of the Science Building — cleared that afternoon.',
        unlock: 'student-030203'
      }
    },

    {
      id: 'student-030203',
      code: '005',
      title: 'Student record · 030203',
      nav: 'Record 030203',
      content:
        '<p>Name: <span class="redacted">[blacked out]</span></p>' +
        '<p>Student ID: 030203</p>' +
        '<p>Class: Class of 2003, Grade 12 Class 2</p>' +
        '<p>Enrolled: September 2000</p>' +
        '<p>Departure record: <span class="warn">June 18, 2003 · reason unknown</span></p>' +
        '<p>Family contact: <span class="redacted">[blacked out]</span></p>' +
        '<p class="dim">A scanned note is tucked into the file, in a childish hand:</p>' +
        '<div class="note-card">' +
        '"If anyone sees this, please tell Zhou Zhiyao I\'ll wait for her at <strong>the usual place</strong>.<br>' +
        '　　　　　　　　　　　　　　— June 18, afternoon"' +
        '</div>',
      puzzle: {
        question: 'When did this student last leave school? (format: 2003-06-18)',
        placeholder: 'Format: 2003-06-18',
        answers: ['2003-06-18', '20030618', 'june 18 2003', 'june 18, 2003', '2003.6.18', '06-18'],
        hints: [
          'Look at the "Departure record" line.',
          'The date is in the file, the same as another student\'s departure date.',
          'The answer is 2003-06-18.'
        ],
        solvedText: 'June 18, 2003 — the same afternoon as the grade notice.',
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
        '<p class="photo-cap">An empty space in the middle of the second row — nobody stands there. On the back:</p>' +
        '</div>' +
        '<div class="note-card">"Two are missing. We know. Nobody dares to say it."</div>' +
        '<p class="dim">The photo is dated June 19 — but the ceremony was June 20. Why take it a day early? And two people are missing.</p>',
      puzzle: {
        question: 'How many students are missing from the photo? (number)',
        placeholder: 'Enter a number',
        answers: ['2', 'two'],
        hints: [
          'Look at the empty space in the diagram, then read the note on the back.',
          'The back of the photo says it plainly.',
          'The answer is 2.'
        ],
        solvedText: '2 missing — the two students with "missing" records.',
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
        '<p>Years at school: 1985 – 2004</p>' +
        '<p>Reason for leaving: <span class="warn">July 2004, resigned voluntarily</span></p>' +
        '<p class="dim">The file contains an unsent letter addressed to the principal:</p>' +
        '<div class="note-card">' +
        '"I have taught for thirty years and never seen anything like this.<br>' +
        'Those two children did not transfer, nor drop out. That afternoon they went into <strong>the third floor of the Science Building</strong> and never came out.<br>' +
        'The school had me sign a confidentiality agreement. I signed it. But I cannot live with myself.<br>' +
        '　　— Chen Yulan, June 2004"' +
        '</div>',
      puzzle: {
        question: 'According to Chen\'s letter, where did the two children go and never come out? (location)',
        placeholder: 'Enter a location',
        answers: ['third floor of the Science Building', 'Science Building third floor', 'Science Building 3rd floor', 'the third floor of the science building'],
        hints: [
          'Read the unsent letter.',
          'It names a specific place that also appeared in the earlier notice.',
          'The answer is "third floor of the Science Building".'
        ],
        solvedText: 'The third floor of the Science Building — Chen\'s letter matches the 2003 notice.',
        unlock: 'final-file'
      }
    },

    {
      id: 'final-file',
      code: '008',
      title: 'Unfiled document · 2003-06-18',
      nav: 'Unfiled document',
      content:
        '<p class="warn-big">⚠ This page appears in no public section</p>' +
        '<p>Document no.: 2003-06-18-15 (matches the handwritten digits in the 2003 notice footer)</p>' +
        '<p>Incident record:</p>' +
        '<div class="note-card mono-block">' +
        'Time: June 18, 2003, 15:00<br>' +
        'Place: Science Building, 3rd floor · Chemistry lab<br>' +
        'Persons involved: Grade 12 Class 2 students 030203, 030205<br>' +
        'Record: The lab was undergoing "ventilation system maintenance" that afternoon; doors and windows sealed during work.<br>' +
        '　　　Two students entered by mistake and were not evacuated in time.<br>' +
        '　　　Both were rescued, recovered, transferred elsewhere for treatment; guardians signed confidentiality agreements.<br>' +
        '　　　To protect privacy, their student records were marked "missing".' +
        '</div>' +
        '<p class="dim">So… they did not disappear. They survived. They were simply "deleted".</p>',
      puzzle: {
        question: 'What "maintenance" was the lab undergoing that afternoon? (system name)',
        placeholder: 'e.g. XX system',
        answers: ['ventilation system', 'ventilation', 'the ventilation system'],
        hints: [
          'Look at the first line of the "Record" block.',
          'The system being maintained is related to air.',
          'The answer is "ventilation system".'
        ],
        solvedText: 'Ventilation system maintenance — sealed doors and windows trapped the two students inside.',
        unlock: 'ending'
      }
    }
  ],

  ending: {
    code: '009',
    title: 'Epilogue',
    content:
      '<p class="hero-title">They are still here</p>' +
      '<p>You spent a whole afternoon clicking through every page of Yunxi Middle School\'s website.</p>' +
      '<p>Those two students with "missing" records did not vanish, and did not die. That afternoon of June 18, 2003, they wandered into a sealed chemistry lab, were rescued — and then the school "deleted" them from every public record.</p>' +
      '<p>Because the accident was the school\'s responsibility. To leave no trace, they erased the evidence that the two children had ever existed.</p>' +
      '<p>Teacher Chen Yulan knew the truth. She signed the confidentiality agreement, but could not live with it, so she resigned in 2004 and left an unsent letter.</p>' +
      '<p>And that empty space in the graduation photo — that was how the classmates secretly remembered them.</p>' +
      '<p class="dim" style="margin-top:20px">You close your laptop. Outside, it is already dark.</p>' +
      '<p class="dim">Some blanks speak louder than any words.</p>' +
      '<p class="ending-mark">(End)</p>'
  }
};
