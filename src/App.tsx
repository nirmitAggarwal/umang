import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import {
  AboutDisha,
  VisionMission,
  TheoryOfChange,
  BoardOfTrustees,
  AdvisoryBoard,
  CommunityInterventions,
} from './pages/disha/DishaPages'
import {
  History,
  OurWork,
  PhilosophyPage,
  FuturePlans,
  SchoolingHighlights,
  OutOfSchool,
  TestimonialsPage,
  Alumni,
  PastEvents,
} from './pages/umang/UmangPages'
import { SchoolsIndex, DemocraticSchool, FoundationSchool, Pathshala } from './pages/umang/Schools'
import { ChangeMakers } from './pages/ChangeMakers'
import { Support } from './pages/Support'
import { Contact, JoinUs, Volunteer, GettingHere } from './pages/Connect'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/disha-trust" element={<AboutDisha />} />
        <Route path="/disha-trust/vision-mission" element={<VisionMission />} />
        <Route path="/disha-trust/theory-of-change" element={<TheoryOfChange />} />
        <Route path="/disha-trust/board-of-trustees" element={<BoardOfTrustees />} />
        <Route path="/disha-trust/advisory-board" element={<AdvisoryBoard />} />
        <Route
          path="/disha-trust/community-interventions"
          element={<CommunityInterventions />}
        />

        <Route path="/umang" element={<History />} />
        <Route path="/umang/history" element={<History />} />
        <Route path="/umang/our-work" element={<OurWork />} />
        <Route path="/umang/philosophy" element={<PhilosophyPage />} />
        <Route path="/umang/future-plans" element={<FuturePlans />} />
        <Route path="/umang/schooling-highlights" element={<SchoolingHighlights />} />
        <Route path="/umang/out-of-school-classes" element={<OutOfSchool />} />
        <Route path="/umang/testimonials" element={<TestimonialsPage />} />
        <Route path="/umang/alumni" element={<Alumni />} />
        <Route path="/umang/past-events" element={<PastEvents />} />

        <Route path="/umang/schools" element={<SchoolsIndex />} />
        <Route path="/umang/schools/democratic" element={<DemocraticSchool />} />
        <Route path="/umang/schools/foundation" element={<FoundationSchool />} />
        <Route path="/umang/schools/pathshala" element={<Pathshala />} />

        <Route path="/generation-of-change-makers" element={<ChangeMakers />} />

        <Route path="/support" element={<Support />} />

        <Route path="/connect/contact" element={<Contact />} />
        <Route path="/connect/join-us" element={<JoinUs />} />
        <Route path="/connect/volunteer" element={<Volunteer />} />
        <Route path="/connect/getting-to-umang" element={<GettingHere />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
