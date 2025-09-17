<template>
  <div class="col-md-4 mb-3">
    <div class="card shadow-sm h-100">
      <div class="card-body">
        <h5 class="card-title">{{ user.name }}</h5>
        <p class="card-text">
          <strong>Email:</strong> {{ user.email }} <br />
          <strong>Phone:</strong> {{ user.phone }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default { props: { user: Object } };
</script>
