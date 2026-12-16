import { Image } from '@nextui-org/image';
import { subtitle, title } from './common/primitives';
import { Link } from '@nextui-org/link';
import { Code } from '@nextui-org/code';
import { stats } from '@/constants/data';

const Hero = () => {
  return (
    <div className="flex flex-col space-y-8">
      <div className="flex flex-col space-y-8 sm:w-3/4">
        <Image
          isZoomed
          width={120}
          alt="Utkarsh Kumar Sahu"
          src="/images/profile.jpeg"
        />
        <div className="flex flex-col">
          <h1 className={title({ class: 'text-4xl lg:text-[2.6rem]' })}>Utkarsh Kumar Sahu</h1>
          <p className={subtitle()}>Founding AI Engineer · IIT (BHU) Varanasi</p>
        </div>
        <div className="flex flex-col gap-4">
          <p>
            I build agentic AI systems and the backend that runs them. I design
            multi-agent workflows with tool calling, MCP and context engineering
            that give agents a live memory of the business, and I run them in
            production with LLMOps: evaluation, guardrails, token cost control
            and observability.
          </p>
          <p>
            I am grounded in system design for multi-tenant, distributed
            backends on Python, FastAPI, PostgreSQL, Docker and Kubernetes.
            Today I am a founding AI engineer at RemoteDesk, building the AI
            brain behind efforti.ai. Before that I was a senior associate data
            scientist at Publicis Sapient, working on NL2SQL, RAG and generative
            AI, and I have built products for clients from document
            intelligence to voice insights platforms.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link isExternal href="/resume.pdf" aria-label="Open resume (PDF)" title="Open resume (PDF)">
            <Code size="md">!pip install @resume</Code>
          </Link>
          <Link href="mailto:utkarsh.bhuiit@gmail.com" aria-label="Email Utkarsh" title="Email utkarsh.bhuiit@gmail.com">
            <Code size="md">$ python mail</Code>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-neutral-300 dark:border-neutral-800 p-4"
          >
            <p className="text-2xl sm:text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
