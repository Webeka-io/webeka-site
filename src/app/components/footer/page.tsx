import Footer from "@/app/components/footer/footer-model1"
import FooterMinimal from "@/app/components/footer/footer-model2"

export default function Footerpage() {
  return (
    <div className="space-y-4">
      <h1 className="text-gray-900 text-6xl text-center mb-10">Footer Page</h1>
    <h2>Footer Model 1</h2>
    <Footer/>
    <h2>Footer Model 2</h2>
    <FooterMinimal/>

    </div>
  );
}
