<template>
	<AboutBase title="skills-backend">
		<div class="w-full flex justify-start items-start p-6">
			<div class="flex flex-col gap-6 w-full">
				<!-- Header Section -->
				<div class="mb-4">
					<h2 class="text-2xl text-green-light font-bold mb-2">Backend Development</h2>
					<p class="text-gray-400">Building scalable, high-performance server architectures processing millions of requests daily</p>
				</div>

				<!-- Performance Metrics Banner -->
				<div class="bg-gradient-to-r from-green-light/10 to-purple/10 border border-line rounded-lg p-4">
					<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
						<div>
							<h4 class="text-3xl font-bold text-green-light">40s → 0.3s</h4>
							<p class="text-sm text-gray-400">Response time optimization</p>
						</div>
						<div>
							<h4 class="text-3xl font-bold text-purple">100K+</h4>
							<p class="text-sm text-gray-400">Active users served</p>
						</div>
						<div>
							<h4 class="text-3xl font-bold text-orange">10M+</h4>
							<p class="text-sm text-gray-400">Daily API requests</p>
						</div>
					</div>
				</div>

				<!-- Main Skills Grid -->
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<!-- Python -->
					<div class="border border-line rounded-lg p-4 hover:border-yellow-500 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
								alt="Python" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Python</h3>
								<span class="text-xs text-yellow-500">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-yellow-500 h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">5+ years • Primary language</p>
					</div>

					<!-- FastAPI -->
					<div class="border border-line rounded-lg p-4 hover:border-green-light transition-all duration-300 hover:shadow-lg hover:shadow-green-light/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" 
								alt="FastAPI" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">FastAPI</h3>
								<span class="text-xs text-green-light">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-green-light h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">3+ years • EdoMatch, Makifaa</p>
					</div>

					<!-- MongoDB -->
					<div class="border border-line rounded-lg p-4 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" 
								alt="MongoDB" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">MongoDB</h3>
								<span class="text-xs text-green-500">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-green-500 h-2 rounded-full" style="width: 90%"></div>
						</div>
						<p class="text-sm text-gray-400">4+ years • TB-scale data</p>
					</div>

					<!-- Redis -->
					<div class="border border-line rounded-lg p-4 hover:border-red-500 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" 
								alt="Redis" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Redis</h3>
								<span class="text-xs text-red-500">Advanced</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-red-500 h-2 rounded-full" style="width: 85%"></div>
						</div>
						<p class="text-sm text-gray-400">3+ years • Caching & queues</p>
					</div>

					<!-- Celery -->
					<div class="border border-line rounded-lg p-4 hover:border-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-plain.svg" 
								alt="Celery" class="w-8 h-8 opacity-70" />
							<div>
								<h3 class="text-white font-semibold">Celery</h3>
								<span class="text-xs text-purple">Advanced</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-purple h-2 rounded-full" style="width: 85%"></div>
						</div>
						<p class="text-sm text-gray-400">3+ years • Async processing</p>
					</div>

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
							<div class="bg-blue-dark h-2 rounded-full" style="width: 80%"></div>
						</div>
						<p class="text-sm text-gray-400">4+ years • DevOps</p>
					</div>
				</div>

				<!-- Advanced Technologies -->
				<div class="border border-line rounded-lg p-4 bg-gradient-to-br from-purple/5 to-green-light/5">
					<h3 class="text-lg text-orange mb-4">🚀 Advanced Technologies</h3>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div class="flex items-start gap-3">
							<i class="ri-database-2-line text-green-light text-xl"></i>
							<div>
								<h4 class="text-white font-medium">Vector Databases</h4>
								<p class="text-sm text-gray-400">Meilisearch, Pinecone • AI-powered search & recommendations</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-robot-line text-purple text-xl"></i>
							<div>
								<h4 class="text-white font-medium">AI/ML Integration</h4>
								<p class="text-sm text-gray-400">Custom chatbots, Resume screening (10K/hour)</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-bank-card-line text-orange text-xl"></i>
							<div>
								<h4 class="text-white font-medium">Payment Systems</h4>
								<p class="text-sm text-gray-400">Stripe integration • International transactions</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-global-line text-blue-dark text-xl"></i>
							<div>
								<h4 class="text-white font-medium">Microservices</h4>
								<p class="text-sm text-gray-400">REST APIs, GraphQL • Distributed systems</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Additional Tools -->
				<div class="border-t border-line pt-6">
					<h3 class="text-lg text-purple mb-4">Technologies & Tools</h3>
					<div class="flex flex-wrap gap-3">
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Laravel
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Express.js
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							PostgreSQL
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							MySQL
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Kubernetes
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							AWS
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							CI/CD
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Nginx
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							RabbitMQ
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Elasticsearch
						</span>
					</div>
				</div>

				<!-- Key Achievements -->
				<div class="border-t border-line pt-6">
					<h3 class="text-lg text-green-light mb-4">💡 Key Backend Achievements</h3>
					<div class="space-y-3">
						<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
							<i class="ri-speed-line text-green-light text-xl"></i>
							<div>
								<h4 class="text-white font-medium">133x Performance Boost</h4>
								<p class="text-sm text-gray-400">Reduced recommendation response from 40s to 0.3s at EdoMatch</p>
							</div>
						</div>
						<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
							<i class="ri-cloud-line text-purple text-xl"></i>
							<div>
								<h4 class="text-white font-medium">TB-Scale Infrastructure</h4>
								<p class="text-sm text-gray-400">Built Makifaa backend handling thousands of GB parallel uploads</p>
							</div>
						</div>
						<div class="flex items-center gap-3 p-3 bg-line/10 rounded-lg">
							<i class="ri-team-line text-orange text-xl"></i>
							<div>
								<h4 class="text-white font-medium">Multi-Region Deployment</h4>
								<p class="text-sm text-gray-400">Deployed across 5 West African countries with 99.9% uptime</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</AboutBase>
</template>

<script setup>
</script>