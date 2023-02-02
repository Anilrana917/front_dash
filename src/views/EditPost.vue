<template>
    <v-container>
        <v-alert border="left" close-text="Close Alert" color="green accent-4" dark dismissible v-if="this.$route.params.message">
            {{ this.$route.params.message }}
        </v-alert>
        
        <v-row no-gutter>
            <v-col sm="10" class="mx-auto">
                <v-card class="pa-5">
                    <v-card-title>Edit This Post</v-card-title>
                    <v-divider></v-divider>
                    <v-form ref="form" class="pa-5" enctype="multipart/form-data" @submit.prevent="updateForm">
                        <v-text-field label="Title" prepend-icon="mdi-note" :rules="rules" v-model="post.title"></v-text-field>
                        <v-text-field label="Category" prepend-icon="mdi-view-list" :rules="rules" v-model="post.category"></v-text-field>
                        <v-textarea label="Content" prepend-icon="mdi-note-plus" :rules="rules" v-model="post.content"></v-textarea>
                        <v-file-input label="Select Image" show-size counter multiple @change="selectFile"></v-file-input>
                        <v-img :src="`https://blogger-point.onrender.com/${post.image}`" width="50% !important"></v-img>
                        <v-btn type="submit" class="mt-3" color="success">Update Post</v-btn>
                    </v-form>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import API from '../api'
export default{
    data(){
        return{
            rules:[(value)=>!!value || 'This field is required!'],
            post: {
                title: '',
                category: '',
                content: '',
                image: ''
            },
            image: '',
        }
    },
    async created(){
        const response = await API.getPostById(this.$route.params.id);
        this.post = response;
    },
    methods: {
        selectFile(file){
            this.image = file[0];
        },
        async updateForm(){
            const formData = new FormData();
            formData.append('image', this.image);
            formData.append('title', this.post.title);
            formData.append('category', this.post.category);
            formData.append('content', this.post.content);
            formData.append('old_image', this.post.image);

            if (this.$refs.form.validate()) {
                const response = await API.updatePost(this.$route.params.id, formData);
                this.$router.push({ name: 'home', params: { message: response.message } })
            }

        }
    }
}
</script>

<style>

</style>