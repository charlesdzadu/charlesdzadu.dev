<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-blue-dark font-bold mb-2">DevOps & Infrastructure</h2>
				<p class="text-gray-400">Automating deployments, managing infrastructure, and ensuring system reliability at scale</p>
			</div>

			<!-- Infrastructure Metrics -->
			<div class="bg-gradient-to-r from-blue-dark/10 to-green-light/10 border border-line rounded-lg p-4">
				<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
					<div>
						<h4 class="text-3xl font-bold text-blue-dark">99.9%</h4>
						<p class="text-sm text-gray-400">Uptime SLA</p>
					</div>
					<div>
						<h4 class="text-3xl font-bold text-green-light">5</h4>
						<p class="text-sm text-gray-400">Countries Deployed</p>
					</div>
					<div>
						<h4 class="text-3xl font-bold text-orange">&lt; 5min</h4>
						<p class="text-sm text-gray-400">Deploy Time</p>
					</div>
				</div>
			</div>

			<!-- Main Skills Grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				<!-- Docker -->
				<div class="border border-line rounded-lg p-4 hover:border-blue-dark transition-all duration-300 hover:shadow-lg hover:shadow-blue-dark/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" 
							alt="Docker" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">Docker</h3>
							<span class="text-xs text-blue-dark">Advanced</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-blue-dark h-2 rounded-full" style="width: 85%"></div>
					</div>
					<p class="text-sm text-gray-400">4+ years • Containerization</p>
				</div>

				<!-- Kubernetes -->
				<div class="border border-line rounded-lg p-4 hover:border-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" 
							alt="Kubernetes" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">Kubernetes</h3>
							<span class="text-xs text-purple">Intermediate</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-purple h-2 rounded-full" style="width: 70%"></div>
					</div>
					<p class="text-sm text-gray-400">2+ years • Orchestration</p>
				</div>

				<!-- AWS -->
				<div class="border border-line rounded-lg p-4 hover:border-orange transition-all duration-300 hover:shadow-lg hover:shadow-orange/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" 
							alt="AWS" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">AWS</h3>
							<span class="text-xs text-orange">Advanced</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-orange h-2 rounded-full" style="width: 80%"></div>
					</div>
					<p class="text-sm text-gray-400">3+ years • Cloud services</p>
				</div>

				<!-- CI/CD -->
				<div class="border border-line rounded-lg p-4 hover:border-green-light transition-all duration-300 hover:shadow-lg hover:shadow-green-light/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg" 
							alt="CI/CD" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">CI/CD Pipelines</h3>
							<span class="text-xs text-green-light">Advanced</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-green-light h-2 rounded-full" style="width: 85%"></div>
					</div>
					<p class="text-sm text-gray-400">GitLab CI, GitHub Actions</p>
				</div>

				<!-- Nginx -->
				<div class="border border-line rounded-lg p-4 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" 
							alt="Nginx" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">Nginx</h3>
							<span class="text-xs text-green-500">Advanced</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-green-500 h-2 rounded-full" style="width: 80%"></div>
					</div>
					<p class="text-sm text-gray-400">Load balancing, Reverse proxy</p>
				</div>

				<!-- Linux -->
				<div class="border border-line rounded-lg p-4 hover:border-yellow-500 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/10">
					<div class="flex items-center gap-3 mb-3">
						<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" 
							alt="Linux" class="w-8 h-8" />
						<div>
							<h3 class="text-white font-semibold">Linux</h3>
							<span class="text-xs text-yellow-500">Expert</span>
						</div>
					</div>
					<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
						<div class="bg-yellow-500 h-2 rounded-full" style="width: 90%"></div>
					</div>
					<p class="text-sm text-gray-400">Ubuntu, CentOS • System admin</p>
				</div>
			</div>

			<!-- Infrastructure Tools -->
			<div class="border border-line rounded-lg p-4">
				<h3 class="text-lg text-orange mb-4">🛠️ Infrastructure & Monitoring</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3">
						<i class="ri-dashboard-3-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Monitoring & Logging</h4>
							<p class="text-sm text-gray-400">Prometheus, Grafana, ELK Stack</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-shield-check-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Security</h4>
							<p class="text-sm text-gray-400">SSL/TLS, Firewall, Security scanning</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-database-2-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Database Management</h4>
							<p class="text-sm text-gray-400">Backup strategies, Replication, Optimization</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-git-branch-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Version Control</h4>
							<p class="text-sm text-gray-400">Git, GitFlow, Branch strategies</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Additional Tools -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-purple mb-4">Tools & Technologies</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Terraform
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Ansible
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Jenkins
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Docker Compose
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Helm
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Vagrant
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Bash Scripting
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Python Automation
					</span>
				</div>
			</div>

			<!-- Key Achievements -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-green-light mb-4">🚀 DevOps Achievements</h3>
				<div class="space-y-3">
					<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
						<i class="ri-time-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Automated Deployment Pipeline</h4>
							<p class="text-sm text-gray-400">Reduced deployment time from hours to minutes</p>
						</div>
					</div>
					<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
						<i class="ri-global-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Multi-Region Infrastructure</h4>
							<p class="text-sm text-gray-400">Deployed across 5 West African countries</p>
						</div>
					</div>
					<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
						<i class="ri-shield-star-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">99.9% Uptime Achievement</h4>
							<p class="text-sm text-gray-400">Maintained high availability for production systems</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>