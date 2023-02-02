import axios from "axios";

// const url = 'http://localhost:5000/api/post';
const url = 'https://blogger-point.onrender.com/api/post';

export default class API{
    // to get all posts from the server
    static async getAllPost(){
        const res = await axios.get(url);
        return res.data
    }
    
    
    // to get single post by id
    static async getPostById(id){
        const res = await axios.get(`${url}/${id}`);
        return res.data
    }

    // insert post into database
    static async addPost(post){
        const res = await axios.post(url, post);
        return res.data
    }

    // to update post into database
    static async updatePost(id, post){
        const res = await axios.patch(`${url}/${id}`, post);
        return res.data
    }

    // to delete the post from database
    static async deletePost(id){
        const res = await axios.delete(`${url}/${id}`);
        return res;
    }
}