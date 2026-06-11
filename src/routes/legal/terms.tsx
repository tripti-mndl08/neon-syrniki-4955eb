import { createFileRoute } from '@tanstack/react-router'
import { Footer, PublicNav } from '../../components/BloodLinkLayout'
export const Route = createFileRoute('/legal/terms')({ component: Page })
function Page() { return <><PublicNav /><main className="legal-page"><h1>Terms & Conditions</h1><p>BloodLink workflows are intended to support verified medical coordination and do not replace clinical judgment or emergency services.</p></main><Footer /></> }
