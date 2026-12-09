<!--
  Profile README for github.com/AhmadR-11
  - Banner and link buttons live in assets/. Edit .github/scripts/build-assets.mjs, then run:
      node .github/scripts/build-assets.mjs
  - The activity card is rebuilt twice a day by .github/workflows/profile-assets.yml
    and published to the `output` branch.
-->

<p align="center">
  <a href="https://ahmadraza-dev.netlify.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
      <img src="assets/banner-light.svg" width="100%" alt="Ahmad Raza, Software Engineer. Building AI automation, full-stack products and the cloud infrastructure they run on.">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://ahmadraza-dev.netlify.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-portfolio-dark.svg"><img src="assets/link-portfolio-light.svg" height="40" alt="Portfolio"></picture></a>&nbsp;
  <a href="https://www.linkedin.com/in/ahmad-raza-53482b316/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-linkedin-dark.svg"><img src="assets/link-linkedin-light.svg" height="40" alt="LinkedIn"></picture></a>&nbsp;
  <a href="mailto:ahmadraza792003@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-email-dark.svg"><img src="assets/link-email-light.svg" height="40" alt="Email"></picture></a>&nbsp;
  <a href="https://leetcode.com/YDt2clcqcJ"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-leetcode-dark.svg"><img src="assets/link-leetcode-light.svg" height="40" alt="LeetCode"></picture></a>
</p>

<br>

I'm a software engineer who turns manual, multi-step business processes into dependable software: **AI workflows** that make decisions, **full-stack products** people rely on, and the **cloud infrastructure** they run on.

- **Now** — building [TalentFlow AI](https://github.com/AhmadR-11/talentflow-ai) and [NicheRadar](https://github.com/AhmadR-11/NicheRadar), autonomous pipelines powered by n8n, LLM agents and vector search.
- **Open to** — full-time engineering roles in AI, full-stack or DevOps, and freelance automation projects.

## Selected work

<table>
<tr>
<td width="50%" valign="top">
<h3><a href="https://github.com/AhmadR-11/talentflow-ai">TalentFlow AI</a></h3>
<p><b>Autonomous recruitment pipeline.</b> Sources candidates, parses résumés, ranks them against the job description with embeddings and runs GPT-4o assessments, orchestrated end to end in n8n.</p>
<p><code>Next.js</code> <code>PostgreSQL</code> <code>Prisma</code> <code>OpenAI</code> <code>Qdrant</code> <code>n8n</code></p>
<details>
<summary>Highlights</summary>
<ul>
<li>Candidate sourcing from LinkedIn, Upwork and Indeed via Apify</li>
<li>Résumé parsing with Affinda; job-description matching on OpenAI embeddings in Qdrant</li>
<li>Asynchronous GPT-4o skill assessments and interviews</li>
<li>Weighted composite scoring with AI-written verdicts on a live HR dashboard</li>
<li>Automated candidate emails with n8n and Resend</li>
</ul>
</details>
</td>
<td width="50%" valign="top">
<h3><a href="https://github.com/AhmadR-11/NicheRadar">NicheRadar</a></h3>
<p><b>AI market &amp; niche intelligence.</b> Collects trend signals, search demand and competitor data, then uses LLMs to score each niche and write a structured market report.</p>
<p><code>Next.js</code> <code>Python</code> <code>OpenAI</code> <code>n8n</code> <code>PostgreSQL</code></p>
<details>
<summary>Highlights</summary>
<ul>
<li>AI-driven web scraping and LLM analysis of trend and search-volume signals</li>
<li>Scores the competitive landscape and monetisation potential of every niche</li>
<li>Structured market-intelligence reports with automated score metrics</li>
<li>n8n and OpenAI orchestration for background ingestion and synthesis</li>
</ul>
</details>
</td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top">
<h3><a href="https://github.com/AhmadR-11/Projectify">Projectify</a></h3>
<p><b>AI-powered FYP management platform.</b> Multi-tenant platform that runs university final-year projects across four role-based portals, with AI plagiarism detection and real-time messaging.</p>
<p><code>Next.js</code> <code>Node.js</code> <code>PostgreSQL</code> <code>Cohere</code> <code>Pinecone</code> <code>Socket.IO</code> <code>Redis</code> <code>Docker</code></p>
<details>
<summary>Highlights</summary>
<ul>
<li>Portals for students, supervisors, evaluation panels and admins</li>
<li>Plagiarism engine: PDF/DOCX → Cohere 1024-dim embeddings → Pinecone cosine similarity</li>
<li>Real-time encrypted messaging over Socket.IO with a Redis adapter</li>
<li>Cron-driven meeting reminders and hardware-approval workflows</li>
<li>Nixpacks/Docker deploys on Railway, with assets on Cloudflare R2</li>
</ul>
</details>
</td>
<td width="50%" valign="top">
<h3><a href="https://github.com/AhmadR-11/NovaHire">NovaHire</a></h3>
<p><b>Privacy-first applicant tracking system.</b> Microservices ATS with employer and candidate portals, where résumé scoring runs on local models so candidate data never leaves the infrastructure.</p>
<p><code>Next.js</code> <code>Express</code> <code>Python</code> <code>MongoDB</code> <code>RabbitMQ</code> <code>spaCy</code></p>
<details>
<summary>Highlights</summary>
<ul>
<li>Node.js API gateway with RabbitMQ for asynchronous service communication</li>
<li>Employer dashboard and candidate portal with real-time application tracking</li>
<li>On-premise résumé analysis and scoring with spaCy and local generative models</li>
</ul>
</details>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top">
<h3>AWS Secure Two-Tier Architecture</h3>
<p><b>Infrastructure as code.</b> A production-style AWS environment provisioned entirely with Terraform and Packer: a custom VPC, a load-balanced auto-scaling web tier and an isolated RDS database tier.</p>
<p><code>Terraform</code> <code>Packer</code> <code>VPC</code> <code>EC2</code> <code>ALB</code> <code>Auto Scaling</code> <code>RDS</code> <code>CloudWatch</code> <code>IAM</code> <code>SSM</code></p>
<details>
<summary>Highlights</summary>
<ul>
<li>Custom VPC (<code>10.0.0.0/16</code>) with public and private subnets, NAT gateway and route tables</li>
<li>Application Load Balancer → Auto Scaling Group on EC2 → private RDS tier</li>
<li>CloudWatch alarms drive horizontal auto-scaling</li>
<li>Remote Terraform state in encrypted S3 with DynamoDB locking</li>
<li>IAM roles and SSM Session Manager for bastion-less, SSH-free access</li>
</ul>
</details>
</td>
</tr>
</table>

## Stack

<table>
<tr>
<td><b>Languages</b></td>
<td><code>TypeScript</code> <code>JavaScript</code> <code>Python</code> <code>SQL</code> <code>C++</code></td>
</tr>
<tr>
<td><b>AI &amp; automation</b></td>
<td><code>n8n</code> <code>LangGraph</code> <code>AutoGen</code> <code>OpenAI API</code> <code>Cohere</code> <code>RAG</code> <code>Pinecone</code> <code>Qdrant</code> <code>pgvector</code></td>
</tr>
<tr>
<td><b>Full-stack</b></td>
<td><code>React</code> <code>Next.js</code> <code>Node.js</code> <code>NestJS</code> <code>Express</code> <code>FastAPI</code> <code>Socket.IO</code> <code>RabbitMQ</code></td>
</tr>
<tr>
<td><b>Data</b></td>
<td><code>PostgreSQL</code> <code>MongoDB</code> <code>MySQL</code> <code>Redis</code> <code>Prisma</code></td>
</tr>
<tr>
<td><b>Cloud &amp; DevOps</b></td>
<td><code>AWS</code> <code>Terraform</code> <code>Packer</code> <code>Docker</code> <code>Kubernetes</code> <code>Nginx</code> <code>GitHub Actions</code> <code>Jenkins</code></td>
</tr>
<tr>
<td><b>AI-assisted dev</b></td>
<td><code>Claude Code</code> <code>Cursor</code> <code>GitHub Copilot</code> <code>Gemini CLI</code> <code>OpenAI Codex</code></td>
</tr>
</table>

## Experience

- **Independent AI & Automation Engineer** &nbsp;<sub>JAN 2026 – PRESENT</sub><br>
  n8n workflows, agentic AI systems and autonomous pipelines.
- **Full-Stack & DevOps Engineer, Nexium** &nbsp;<sub>JUN 2025</sub><br>
  Microservices, CI/CD, React and Node.js applications, cloud infrastructure.
- **BS Software Engineering, FAST-NUCES** &nbsp;<sub>2022 – 2026</sub><br>
  Data structures, operating systems, cloud and distributed systems.

## On GitHub

<a href="https://github.com/AhmadR-11?tab=repositories">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/AhmadR-11/AhmadR-11/output/activity-dark.svg">
    <img src="https://raw.githubusercontent.com/AhmadR-11/AhmadR-11/output/activity-light.svg" width="100%" alt="GitHub activity over the last 12 months, and most-used languages across public repositories">
  </picture>
</a>

<br>
<br>

<p align="center">
  <b>Have a process worth automating?</b> Let's talk: <a href="mailto:ahmadraza792003@gmail.com">ahmadraza792003@gmail.com</a>
</p>
