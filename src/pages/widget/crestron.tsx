import { useEffect } from "react";

export default function CrestronWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://widget.kapa.ai/kapa-widget.bundle.js";
    script.setAttribute("data-website-id", "6838c5a9-7e74-474d-9c5f-f19309affa0f");
    script.setAttribute("data-project-name", "Crestron");
    script.setAttribute(
      "data-project-logo",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp7fn-PMDGOcuHSvgRs6-G7FSH7gTM1DERqQ&s"
    );
    script.setAttribute("data-modal-title", "Crestron AI Assistant");
    script.setAttribute(
      "data-modal-disclaimer",
      "This is a custom LLM for Crestron. Answers are AI-generated based on the available documentation and may contain inaccuracies."
    );
    script.setAttribute(
      "data-modal-example-questions",
      "How do I configure SIMPL Windows?,What is Crestron Fusion Cloud?"
    );
    script.setAttribute("data-button-text", "Ask AI");
    script.setAttribute("data-button-text-color", "#FFFFFF");
    script.setAttribute("data-launcher-button-background-color", "#004B80");
    script.setAttribute("data-modal-header-color", "#FFFFFF");
    script.setAttribute("data-modal-header-background-color", "#004B80");
    script.setAttribute("data-hyperlink-color", "#004B80");
    script.async = true;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <div className="max-w-2xl text-center">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp7fn-PMDGOcuHSvgRs6-G7FSH7gTM1DERqQ&s"
          alt="Crestron Logo"
          className="mx-auto mb-8 h-16 object-contain"
        />
        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          Crestron AI Assistant Demo
        </h1>
        <div className="mb-8 space-y-4 text-left text-gray-600">
          <p>
            <strong>What is this?</strong> A demo of{" "}
            <a
              href="https://kapa.ai"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              kapa.ai
            </a>{" "}
            for Crestron. Try asking a question! Powered by your{" "}
            <a
              href="https://docs.crestron.com/en-us/index/Content/Topics/Home.htm"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tech Docs
            </a>
            .
          </p>
          <p>
            <strong>Why kapa?</strong> 200+ companies (Logitech, Silicon Labs,
            Espressif, HPE, Cognite, Intel) use Kapa to build accurate AI
            assistants from their docs and 50+{" "}
            <a
              href="https://docs.kapa.ai/data-sources/overview"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              other sources
            </a>
            , and deploy across docs, support, and product in hours -{" "}
            <a
              href="https://docs.kapa.ai/integrations/"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              learn more
            </a>
            .
          </p>
        </div>
        <p className="text-sm text-gray-500">
          Click the "Ask AI" button in the bottom right corner to try it out.
        </p>
      </div>
    </div>
  );
}
