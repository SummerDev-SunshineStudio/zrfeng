/* ===================================================================
 * "The Missing Student" — ARG puzzle game data (English)
 *
 * Design rules (from real ARG craft guides):
 *   1. Every clue must clearly point to the next (dominoes).
 *   2. Each stage has 3 hint tiers: nudge → specific → almost the answer.
 *   3. Every puzzle must be mathematically solvable and verifiable.
 *   4. The ending resolves the story and leaves a Season 2 hook.
 *
 * Chain:
 *   1. Locker number in the SMS draft      -> B-17
 *   2. Caesar cipher FRGLQJ (shift back 3) -> CODING
 *   3. CODING -> programming book call no. -> TP312/H8
 *   4. Altered location on the sticky note -> Old Science Block
 *   5. Year carved on the rooftop door     -> 1998
 * =================================================================== */

var ARG_DATA = {
  scenes: [
    {
      title: 'Stage 1 · The Unsent Text',
      body:
        '<p>On the afternoon of November 18, 2024, <strong>Lin Zhiyuan</strong>, a Grade 8 student at Third Municipal Middle School, went missing.</p>' +
        '<p>That afternoon the <strong>power went out</strong> at school and the CCTV recorded nothing. Classmates said he stayed in the classroom alone after school, and no one saw him again.</p>' +
        '<p>Police found his phone in the lockers along the back wall. After charging it, they found an unsent message sitting in the <strong>Drafts</strong> folder — the recipient field was empty.</p>',
      clues: [
        {
          tag: 'Exhibit A · SMS draft',
          text:
            '"If I don\'t make it home today, go look at the exercise book in my locker."<br>' +
            '"My locker is in row <span class="mono">B</span>, the <span class="mono">17</span>th one from the front."<br>' +
            '"Don\'t trust the blackout. Don\'t trust the cameras."',
          note: 'No recipient, no send time — it was written in one go.'
        }
      ],
      answers: ['B-17', 'B17', 'row B 17', 'B row 17'],
      placeholder: 'Which locker is Lin\'s?',
      hints: [
        'The draft tells you the locker location directly.',
        'He gave a row letter and a number.',
        'Put them together: B-17.'
      ],
      solvedText: 'You located locker B-17.'
    },
    {
      title: 'Stage 2 · Locker B-17',
      body:
        '<p>The homeroom teacher opened B-17 with a spare key. Tucked at the back was an unlabelled exercise book.</p>' +
        '<p>On the last page was a folded sheet of paper. In Lin\'s handwriting: a string of letters, with a line of pencil notes beside it.</p>',
      clues: [
        {
          tag: 'Exhibit B · The note',
          text:
            'The letters:<br>' +
            '<span class="mono" style="font-size:17px;letter-spacing:4px">FRGLQJ</span><br><br>' +
            'Pencil note: <span class="hl">"Count back three"</span>',
          note: 'Lin was the maths rep and won the school logic competition last year. He loved ciphers.'
        },
        {
          tag: 'Background',
          text:
            '"Count back three" for letters usually means a <strong>shift along the alphabet</strong>.<br>' +
            'It is a very old cipher — Julius Caesar used it to send military messages two thousand years ago.'
        }
      ],
      answers: ['CODING'],
      placeholder: 'Shift each letter of FRGLQJ back 3 — what do you get?',
      hints: [
        '"Count back three" = move each letter 3 steps back (F→C, R→O…).',
        'One by one: F→C, R→O, G→D, L→I, Q→N, J→G.',
        'Together they spell CODING.'
      ],
      solvedText: 'You decoded CODING.'
    },
    {
      title: 'Stage 3 · Borrowing records',
      body:
        '<p><span class="mono">CODING</span>. You remember Lin was in the school programming club.</p>' +
        '<p>The library system is still online. You check his borrowing history from the week before he vanished — he kept borrowing the same programming book.</p>',
      clues: [
        {
          tag: 'Exhibit C · Borrowing record',
          text:
            'Title: <span class="hl">C Programming: From Beginner to Giving Up</span><br>' +
            'Call number: <span class="mono" style="font-size:15px">TP312/H8</span><br>' +
            'Borrower: Lin Zhiyuan<br>' +
            'Borrowed <span class="hl">4 times</span> in one week (Nov 11 – Nov 17)',
          note: 'Four times in a week is odd. He was either looking for something in that book, or hiding something.'
        }
      ],
      answers: ['TP312/H8', 'TP312H8', 'TP312'],
      placeholder: 'What is the call number of that book?',
      hints: [
        'The call number is right there in the record.',
        'Format: letters+digits/letters+digits.',
        'Copy it exactly: TP312/H8.'
      ],
      solvedText: 'Call number TP312/H8. You head for the shelf.'
    },
    {
      title: 'Stage 4 · The sticky note',
      body:
        '<p>You find the book at TP312/H8. Between the pages is a sticky note.</p>' +
        '<p>It once named a place, but someone scrubbed it out with black pen and wrote a new word beside it. The crossed-out characters are still faintly legible.</p>',
      clues: [
        {
          tag: 'Exhibit D · Sticky note',
          text:
            'Crossed out: <span class="mono" style="text-decoration:line-through;color:#8a8f99">Old Science Block</span><br>' +
            'Rewritten: <span class="mono">Rooftop</span><br><br>' +
            'Below: <span class="hl">"Nov 18, 17:30. Don\'t let anyone see you."</span>',
          note: 'The school has two buildings: the teaching block and the Old Science Block. The latter has been sealed for a year; its rooftop gate is locked.'
        }
      ],
      answers: ['Old Science Block', 'Old Science Building', 'Science Block', 'the Old Science Block'],
      placeholder: 'Which place was crossed out?',
      hints: [
        'The crossed-out words spell the name of a building.',
        'It has been sealed for a year; its rooftop gate is locked.',
        'The answer is "Old Science Block".'
      ],
      solvedText: 'The Old Science Block — sealed for a year.'
    },
    {
      title: 'Stage 5 · The 17-minute blackout',
      body:
        '<p>It all lines up.</p>' +
        '<p>On the afternoon of November 18, the school "happened" to lose power for <strong>17 minutes</strong> — 17:23 to 17:40. No cameras, no lights, and everyone assumed Lin had long gone home.</p>' +
        '<p>He hadn\'t. He went to the Old Science Block, sealed for a year. On the third-floor rooftop you find his backpack, and a door sealed shut with concrete.</p>',
      clues: [
        {
          tag: 'Exhibit E · Last diary page',
          text:
            '"They said they were too scared to go. I went alone."<br>' +
            '"This isn\'t a prank. I really want to know —<br>' +
            'what is behind that door."'
        },
        {
          tag: 'The scene',
          text:
            'On the concrete-sealed door at the end of the rooftop, someone scratched a string of digits with a key.<br>' +
            'Four digits, like a year: <span class="mono" style="font-size:15px">1 9 9 8</span>',
          note: 'What was this building used for before 1998?'
        }
      ],
      answers: ['1998'],
      placeholder: 'What year is carved on the door? (4 digits)',
      hints: [
        'It is right there on the door — four digits.',
        'The digits look like a year.',
        'The answer is 1998.'
      ],
      solvedText: '1998. Before 1998 this building was—'
    }
  ],

  ending:
    '<p><strong>Case Closed · 1998</strong></p>' +
    '<p>In 1998, Third Municipal Middle School had not yet moved to its current site.</p>' +
    '<p>The Old Science Block used to be a <strong>boarding school</strong> that has since closed. Behind the concrete-sealed door is a forgotten basement.</p>' +
    '<p>Lin Zhiyuan did not vanish.</p>' +
    '<p>In those 17 minutes he walked through a door that should never have been opened — and <em>found the names of another group of children, 26 years old.</em></p>' +
    '<p style="color:#6d7f8f;font-size:13px;margin-top:20px">(Season 1 · End)</p>' +
    '<p style="color:#6d7f8f;font-size:12.5px">Thanks for reading the whole file. If you enjoyed it, share it with classmates and solve it together.</p>'
};
