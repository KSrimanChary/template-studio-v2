import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { FileMap } from './buildProject';
import { ProjectConfig } from '../state/types';

export async function downloadProjectZip(c: ProjectConfig, files: FileMap): Promise<void> {
  const zip = new JSZip();
  const slug = c.appName.toLowerCase().replace(/\s+/g, '-');
  const folder = zip.folder(slug)!;

  Object.entries(files).forEach(([filePath, content]) => {
    folder.file(filePath, content);
  });

  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  saveAs(blob, `${slug}.zip`);
}
