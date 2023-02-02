<template>
  <v-container>
    <v-row no-gutters>
      <v-col sm="10" class="pa-4 mx-auto">
        <v-card class="pa-2">
          <v-img
            :src="`https://blogger-point.onrender.com/${post.image}`"
            width="100%"
          ></v-img>
          <v-card-action class="pb-0">
            <v-row class="mt-1 mx-1">
              <v-col sm="2">
                <v-btn small outlined color="primary">{{
                  post.category
                }}</v-btn>
              </v-col>
              <v-col sm="10" class="d-flex justify-end">
                <v-btn
                  color="success"
                  text
                  :to="{ name: 'edit-post', params: { id: post._id } }"
                  >Edit</v-btn
                >
                <v-btn color="red" text @click="removePost(post._id)"
                  >Delete</v-btn
                >
              </v-col>
            </v-row>
          </v-card-action>
          <v-card-subtitle class="headline">
            <h3>{{ post.title }}</h3>
            <v-card-subtitle>
              <v-card-text class="grey--text">
                <p>{{ post.content }}</p>
                <p>{{ post.created }}</p>
              </v-card-text>
            </v-card-subtitle>
          </v-card-subtitle>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import API from "../api";
export default {
  data() {
    return {
      post: {},
    };
  },
  async created() {
    const response = await API.getPostById(this.$route.params.id);
    this.post = response;
  },
  methods: {
    async removePost(id) {
      const response = await API.deletePost(id);
      if (response.status == 200) {
        this.$router.push("/");
      }
      return response;
    },
  },
};
</script>

<style>
.v-image.v-responsive.theme--light {
  width: 100% !important;
}
.v-card__text.grey--text {
  padding-left: 2%;
}
.v-card__subtitle {
  padding-left: 0;
}
.headline h3 {
  padding-left: 2%;
}

@media screen and (max-width: 767px) {
  .col-sm-2.col {
    padding-left: 5px;
  }
  .v-application .d-flex {
    display: flex !important;
    padding-right: 0;
  }
}
</style>