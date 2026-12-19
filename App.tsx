import { StatusBar } from "expo-status-bar";
import { Image, ScrollView, Text, TextInput, View } from "react-native";

type MenuItem = {
    id: string;
    name: string;
    description: string;
    price: string;
    imageUrl: string;
};

const menuItems: MenuItem[] = [
    {
        id: '1',
        name: 'Kalua Pork Plate',
        description: 'Slow-roasted pork with steamed rice and mac salad.',
        price: '$14.50',
        imageUrl:
            'https://s3-media0.fl.yelpcdn.com/bphoto/CuV1uPVmtjsEJ_46065O3Q/348s.jpg?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '2',
        name: 'Musubi',
        description: 'Rice and Teriyaki Spam wrapped in Seaweed ',
        price: '$4.00',
        imageUrl:
            'https://tasteofaloharesturant.com/pluto-images/replatedMenuPhotoV2/plating-v2.40.4/beqHh6iCbS4Z/1yjhO5TNyudb-e3d152c0ffbd9aac.png?w=960&fit=cover?auto=format&fit=crop&w=800&q=80',
    },
    ]
