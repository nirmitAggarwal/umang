export const TRUSTEES = [
  {
    name: 'Amit Jain',
    role: 'President',
    bio: 'A resident of Ganaur and a well-known face in the city, Amit is a businessman with a deep interest in social work; education is his favourite subject. He played an important role in carrying Umang to where it is today, and visits often to sit with students and teachers.',
  },
  {
    name: 'Happy Arora',
    role: 'Vice-President',
    bio: 'A Delhi-based garment businessman with a long interest in social issues, Happy has been associated with Umang from its earliest days. He also leads another branch of the work in Delhi, where about 50 children of rag pickers study.',
  },
  {
    name: 'Mukesh Digani',
    role: 'Founder Secretary',
    bio: 'In the education sector for over two decades as a physical education teacher and school vice-principal, Mukesh founded Disha Trust ten years ago and then established Umang Pathshala. He also works as State Advocacy Manager at Breakthrough.',
  },
  {
    name: 'Madan Mittal',
    role: 'Treasurer',
    bio: 'A well-known face in Ganaur and a garment businessman, Madan believes in simplicity and is deeply concerned with social and educational questions. He holds the treasurer’s responsibility for Disha Trust and Umang.',
  },
  {
    name: 'Dr. Shyam',
    role: 'Patron',
    bio: 'An orthopaedic doctor practising at his own clinic in Ganaur, he has written a novel and edited magazines. He helped frame the ideology of Umang and offers free medical care to all of Umang’s teachers and students.',
  },
  {
    name: 'Virendra Chugh (Vinni)',
    role: 'Patron',
    bio: 'In business in Ganaur with a special interest in cricket, Vinni is the founder president of Disha Trust and remains closely involved in its management.',
  },
  {
    name: 'Sandeep Singhal',
    role: 'Trustee Member',
    bio: 'In the school uniform business in Ganaur, Sandeep is associated with several organisations and contributes to many of Umang’s activities as a specially invited member of the executive body.',
  },
  {
    name: 'Pooja Digani',
    role: 'Trustee Member',
    bio: 'A physical education teacher with 22 years in education, Pooja is a founding member of Disha Trust and has played a significant part in the establishment and growth of Umang.',
  },
]

export const ADVISORS = [
  {
    name: 'Khilesh Chaturvedi',
    role: 'Planning, monitoring & evaluation',
    bio: 'A freelance advisor to civil society organisations working for the rights of the marginalised, and an evaluator and trainer. His work covers planning, monitoring and evaluation, community-managed development, and training of trainers and facilitators, across India, South Asia, Africa and the Netherlands.',
  },
  {
    name: 'Baljeet Yadav',
    role: 'Rural education',
    bio: 'Co-founder of Varitra Foundation, an organisation working to transform rural education. A TISS Mumbai postgraduate and Hansraj College alumnus, he has eight years of experience in education, youth development and women’s empowerment projects.',
  },
  {
    name: 'Caroline',
    role: 'Whole child approach',
    bio: 'Twenty years in education and development, working through a Whole Child Approach: educator support, social-emotional development and learning, stronger parent partnerships and deeper community engagement.',
  },
  {
    name: 'Somsuvra',
    role: 'School operations',
    bio: 'An engineering graduate from Jadavpur University who joined the Teach For India Fellowship in 2015, teaching mathematics. He has led operations and programme strategy for school networks in Pune and Nagpur, including government relations and outreach.',
  },
]

export type ValueIcon = 'equity' | 'justice' | 'dignity' | 'freedom' | 'love'

export const VALUES: { title: string; text: string; icon: ValueIcon }[] = [
  { title: 'Equity', icon: 'equity', text: 'Every child can learn. Circumstances, not capability, decide who gets left behind.' },
  { title: 'Justice', icon: 'justice', text: 'Education is a right, not a service sold to those who can pay.' },
  { title: 'Dignity', icon: 'dignity', text: 'Children keep their self-respect, in and out of the classroom.' },
  { title: 'Freedom', icon: 'freedom', text: 'No fear of punishment or judgement; freedom to ask and to disagree.' },
  { title: 'Love', icon: 'love', text: 'Relationships come first. A child who feels cared for learns.' },
]

export const THEORY_OF_CHANGE = [
  {
    step: '01',
    title: 'Intervene in education, culture and literature',
    text: 'Deep work with children and young people using theatre, sport, reading and democratic structures inside a school.',
  },
  {
    step: '02',
    title: 'Build agency in young people',
    text: 'Adolescents learn to voice concerns, hold a vote, take responsibility and organise with others.',
  },
  {
    step: '03',
    title: 'Connect agency to community',
    text: 'Young people question and participate in local institutions such as the Gram Panchayat, aligning social and political life with constitutional values.',
  },
  {
    step: '04',
    title: 'A generation of change agents',
    text: 'Young adults capable of demanding accountability from bureaucracy, judiciary, media and political leaders — a generation committed to an equity-based society.',
  },
]

export const INTERVENTIONS = [
  {
    title: 'Vocational Training Centres',
    text: 'Skill-building for girls in tandem with market requirements: basic computer skills, spoken English and tailoring.',
  },
  {
    title: 'Beti Utsav',
    text: 'A celebration of the birth of a girl child, held to shift conservative patriarchal norms and to highlight the achievements of women in the community.',
  },
  {
    title: 'Theatre and Cultural Events',
    text: 'Events at and beyond Umang that reach the local community. Theatre builds visceral connections, opens conversations on social issues, and sits alongside book exhibitions and discourses around constitutional values.',
  },
  {
    title: 'Disha Learning Centres',
    text: 'Hubs for progressive social transformation planned around pre-primary and primary study circles, bridge courses, a library, sport, Theatre of the Oppressed and capacity-building workshops — work with children aged 3–5, young adults 11–17 and youth 18–24 in Haryana’s villages.',
  },
]
