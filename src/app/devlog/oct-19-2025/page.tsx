import Image from 'next/image';

export default function Oct19Log() {
    return (
        <section className="border-3 border-zinc-800 border-solid prose prose-invert max-w-screen max-h-screen mx-auto py-12 pl-10">
            <div className="flex flex-row pb-10">
                <Image 
                src="/entryIcon.png"
                alt="Screenshot of gecho image"
                width={100}
                height={80}
                className="w-[100px] h-[94px] object-contain border-2 border-zinc-800 border-solid "
                />
                <h1 className="text-[60px] text-center pl-[20px]">Devlog - October 19, 2025</h1>
            </div>
            <h2>So It Begins...</h2>
            <p>
                Welcome to gechodrift!
                So I wanted to make a comic site and maybe put together a game so I could build some coding experience. After looking around it seems like <code>Next.js</code>
                was a popular framework to build a static site off of. I spent some time building (very ugly) components as a base to build off of. 
            </p>
            <br />
            <h2>Sidebar</h2>
            <p>The first component I built was the Sidebar. This will slowly populate all of my entries and allow for quick navigation through them. I can already see a problem that needs to be
                solved in the future. If I start getting a breadth of entries, how will I organize them?
                <br/>
                <br/>
                <p>
                    I&apos;m thinking I&apos;ll eventually organize it in maybe the following ways
                </p>
                <div className="pl-10">
                    <code>
                        - entry year
                    </code>
                        <br/>
                    <code className="pl-10">
                        - entry month
                    </code> 
                        <br/>
                    <code className="pl-20">
                        - entry day
                    </code>
                </div>
                <br />
                <p>
                    I&apos;ll probably end up adding a date picker and maybe a search. It will depend on the importance of it.
                </p>
            </p>
            <br />
            <h2>Entries</h2>
            <br />
            <p>
                For my entries I know I&apos;ll have to figure something out. Currently they will be static classes. I&apos;m not sure if it&apos;s standard for these types of blogs to 
                have static entries. Since this is my first time really jumping in and creating a website. Not only will it probably not be scalable. This site is definitely not mobile optimized.
                It will look terrible on any mobile device. Once i get the look and feel of how to do a dynamic entry (if possible) I&apos;ll look into the scale issue.
            </p>

        </section>
    );
}