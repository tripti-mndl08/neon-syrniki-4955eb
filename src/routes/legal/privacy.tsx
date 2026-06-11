import { createFileRoute } from '@tanstack/react-router'
import { Footer, PublicNav } from '../../components/BloodLinkLayout'
export const Route = createFileRoute('/legal/privacy')({ component: Page })
function Page() { return <><PublicNav /><main className="legal-page"><h1>Privacy Policy</h1><p>BloodLink is designed to limit sensitive contact and health-related visibility until a verified request requires matching.</p></main><Footer /></> }
