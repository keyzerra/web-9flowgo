import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { icons, viewport } from "@/lib/site";

export { viewport };
export const metadata: Metadata = { title: "Page not found | 9FlowGo", icons };

// Robot dari terminal 9FlowGo, sedang tersesat.
const robot = `                      oo
  ######              oo
##########    oooooooooooooooooo
##########    oooooooooooooooooo
##########    oo  oooooo  oooooo
##########    oo  oooooo  oooooo
##########    oooooooooooooooooo
##########    oooooooooooooooooo
##########
##########    ########
##########    ############
##########        ##########
##########            ########
##########              ########
##########              ########
  ######                ##########`;

/** Satu halaman untuk semua alamat yang tidak ada, jadi memuat kedua bahasa. */
export default function NotFound() {
  return (
    <Shell lang="en" lost>
      <main id="isi" className="wrap lost">
        <pre aria-hidden="true">{robot}</pre>
        <h1>This page does not exist.</h1>
        <p>The address may be mistyped, or the page has moved.</p>
        <p lang="id">Halaman ini tidak ada. Alamatnya mungkin salah ketik, atau halamannya sudah pindah.</p>
        <div className="actions">
          <a className="btn" href="/">Go to the home page</a>
          <a className="btn btn--quiet" href="/id/" lang="id">Ke beranda</a>
        </div>
      </main>
    </Shell>
  );
}
