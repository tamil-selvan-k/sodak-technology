import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatButtons from '@/components/layout/FloatButtons'
import { PublicExperienceProvider } from '@/components/layout/PublicExperience'
import PageTransition from '@/components/ui/PageTransition'
import ScrollToTop from '@/components/ui/ScrollToTop'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicExperienceProvider>
      <div className="sodak-site">
        <ScrollToTop />
        <Navbar />
        <main className="sodak-public-main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatButtons />
      </div>
    </PublicExperienceProvider>
  )
}
