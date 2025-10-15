import React from "react";

import {
  CardContainer,
  Content,
  HasInfo,
  ImageBackground,
  PostInfo,
  UserInfo,
  UserPicture,
} from "./styles";
import { FiThumbsUp } from "react-icons/fi";

const Card = () => {
  return (
    <CardContainer>
      <ImageBackground src="https://happy.com.br/wp-content/uploads/2015/07/Por-que-aprender-a-programar.webp" />
        <Content>
            <UserInfo>
                <UserPicture src="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
                <div>
                    <h4>GitHub</h4>
                    <p>Há 2 anos</p>
                </div>
            </UserInfo>
            <PostInfo>
                <h4>Aprendendo React na prática</h4>
                <p>Hoje eu aprendi a criar um projeto do zero usando React. Foi muito bacana!</p>
            </PostInfo>
            <HasInfo>
                <h4>#react #javascript #frontend</h4>
                <p> 
                    <FiThumbsUp /> 10
                </p>
            </HasInfo>
        </Content>
    </CardContainer>
  );
};

export {Card};
