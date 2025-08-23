<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-green-light font-bold mb-2">Books</h2>
				<p class="text-gray-400">Knowledge and wisdom from the written word</p>
			</div>

			<!-- Reading List -->
			<div class="border border-line rounded-lg p-6">
				<h3 class="text-lg text-purple mb-4">📚 Reading List</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-code-box-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Clean Code</h4>
							<p class="text-sm text-gray-400">Robert C. Martin • Software craftsmanship</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-building-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Design Patterns</h4>
							<p class="text-sm text-gray-400">Gang of Four • Software architecture</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-rocket-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Zero to One</h4>
							<p class="text-sm text-gray-400">Peter Thiel • Startup innovation</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-lightbulb-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">The Lean Startup</h4>
							<p class="text-sm text-gray-400">Eric Ries • Business methodology</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Book Categories -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-orange mb-4">Favorite Categories</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Software Engineering
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						System Design
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Business & Startups
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Leadership
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Psychology
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Innovation
					</span>
				</div>
			</div>

			<!-- Currently Reading -->
			<div class="border border-line rounded-lg p-4 bg-gradient-to-br from-purple/5 to-green-light/5">
				<h4 class="text-md text-white mb-2">📖 Currently Reading</h4>
				<p class="text-sm text-gray-400">Building Microservices • Designing Data-Intensive Applications</p>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>