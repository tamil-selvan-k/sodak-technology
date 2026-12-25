import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatButtons from '@/components/layout/FloatButtons'
import PageTransition from '@/components/ui/PageTransition'
import ScrollToTop from '@/components/ui/ScrollToTop'
import LeadCaptureProvider from '@/components/ui/LeadCaptureProvider'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <LeadCaptureProvider>
      <ScrollToTop />
      <Navbar />
      <main className="public-main">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <FloatButtons />
    </LeadCaptureProvider>
  )
}
