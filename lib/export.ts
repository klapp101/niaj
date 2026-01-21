import { domToPng } from "modern-screenshot";

export async function exportToImage(element: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await domToPng(element, {
    scale: 2, // Higher resolution
    backgroundColor: "#ffffff",
    filter: (node: Node) => {
      // Filter out elements with hide-on-export class
      if (node instanceof HTMLElement && node.classList.contains("hide-on-export")) {
        return false;
      }
      return true;
    },
  });

  // Download the image
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

