import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { BubbleAppOwnersLandingPage } from "@/components/landing/BubbleAppOwnersLandingPage";
import { LegalDocumentPage } from "@/components/landing/LegalDocumentPage";
import { ProductDocsPage } from "@/components/landing/ProductDocsPage";
import { St4ckLandingPage } from "@/components/landing/St4ckLandingPage";
import { privacyPolicy, termsOfUse } from "@/content/st4ckLegal";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<St4ckLandingPage />} />
          <Route path="/bubble" element={<BubbleAppOwnersLandingPage />} />
          <Route path="/docs" element={<ProductDocsPage />} />
          <Route path="/privacy" element={<LegalDocumentPage document={privacyPolicy} />} />
          <Route path="/terms" element={<LegalDocumentPage document={termsOfUse} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
