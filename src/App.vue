
<template>
  <v-app id="inspire">
    <v-navigation-drawer v-model="drawer" app>
      <v-list-item>
        <v-list-item-content>
          <v-list-item-title> <h3>Blogger_Point</h3> </v-list-item-title>
          <v-list-item-subtitle> <p class="pt-2">MEVN Stack App</p> </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-divider></v-divider>
      <v-list dense>
        <v-list-item-group  color="primary">
          <v-list-item v-for="(item, i) in items" :key="i" :to="item.link" link>
            <v-list-item-icon>
              <v-icon v-text="item.icon"></v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.title"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app>
      <div class="menu-left">
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

        <v-toolbar-title>Application</v-toolbar-title>
      </div>
        <div class="theme-toggler">
          <v-tooltip v-if="!$vuetify.theme.dark" bottom>
            <template v-slot:activator="{ on }">
              <v-btn v-on="on" color="info" small fab @click="darkMode">
                <v-icon class="mr-1">mdi-moon-waxing-crescent</v-icon>
              </v-btn>
            </template>
            <span>Dark Mode On</span>
          </v-tooltip>

          <v-tooltip v-else bottom>
            <template v-slot:activator="{ on }">
              <v-btn v-on="on" color="info" small fab @click="darkMode">
                <v-icon color="yellow">mdi-white-balance-sunny</v-icon>
              </v-btn>
            </template>
            <span>Dark Mode Off</span>
          </v-tooltip>
        </div>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data: () => ({ 
    drawer: null,
    items: [
      { title: 'Home', icon: 'mdi-home', link: '/' },
      { title: 'Add Post', icon: 'mdi-note-plus', link: '/add-post' },
      { title: 'About', icon: 'mdi-help-box', link: '/about' },
    ], 
  }),
  
  mounted(){},

 

  methods: {
    darkMode() {
      this.$vuetify.theme.dark = !this.$vuetify.theme.dark;
    },
    
  },
};
</script>

<style>
.menu-left{
  display: flex;
  align-items: center;
}
.v-toolbar__content, .v-toolbar__extension{
  justify-content: space-between;
}
.v-btn--fab.v-size--small {
    height: 30px;
    width: 30px;
}
.v-btn--icon.v-size--small .v-icon, .v-btn--fab.v-size--small .v-icon {
    font-size: 20px;
}
</style>